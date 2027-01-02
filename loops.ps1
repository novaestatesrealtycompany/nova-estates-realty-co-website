#Requires -Version 5.1
<#
.SYNOPSIS
  Nova Estates | Batch_002 | Production A and B. Looped batch runner.
.EXAMPLE
  powershell -NoProfile -ExecutionPolicy Bypass -File ".\Send-NovaProductionAB-30.ps1" -Campaign A -BatchSize 25 -Loops 3 -SendConfirm "SEND-A"
#>
[CmdletBinding()]
param(
    [ValidateSet('Both','A','B')][string]$Campaign = 'Both',
    [ValidateRange(1,30)][int]$BatchSize = 30,
    [ValidateRange(1,100)][int]$Loops = 0,
    [SecureString]$ApiSecret,
    [string]$SendConfirm = '',
    [switch]$PreviewOnly,
    [switch]$AllowInternalOnly
)

$ErrorActionPreference = 'Stop'
$ProgressPreference = 'SilentlyContinue'
$VerbosePreference = 'SilentlyContinue'
$DebugPreference = 'SilentlyContinue'
$endpoint = 'https://script.google.com/macros/s/AKfycbyf2s638JtTIHmUwR6vzqFZfup-g2TtyWuCpyJ-G4X7guSCr8z71JKyYSI71wcEXY4q/exec'
$plans = @(
    [pscustomobject]@{ Key='A'; Id='NE-82578446'; Template='Fresh_Enquiry' }
    [pscustomobject]@{ Key='B'; Id='NE-82578440'; Template='Property_Introduction' }
)
$plans = @($plans | Where-Object { $Campaign -eq 'Both' -or $_.Key -eq $Campaign })

$secretInput = $ApiSecret
$phase = 'Starting'
$atRisk = ''
$totalAccepted = 0
$exitCode = 0
$sentHere = @{}
$previews = @{}

function Format-NovaMessage([string]$Value) {
    $s = $Value -replace '[\x00-\x1f\x7f-\x9f]', ' '
    $s = $s -replace '(?i)(token|authorization|api_secret|password|bearer|<).*','[hidden]'
    $s = $s -replace 'https?://\S+|[A-Za-z0-9_-]{34,}', '[hidden]'
    if ($s.Length -gt 350) { $s = $s.Substring(0,350) }
    return $s
}

function Invoke-NovaAction {
    param($Plan, [ValidateSet('previewCampaignAB','approveCampaignAB','sendCampaignBatch')]$Action,
          [string]$Ticket, [string]$Approver)
    if ($PreviewOnly -and $Action -ne 'previewCampaignAB') { throw 'Preview-only mode.' }
    $payload = @{
        action = $Action
        Campaign_ID = $Plan.Id
        Campaign_Type = 'Campaign_' + $Plan.Key
        testMode = $false
        maxRecipients = $BatchSize
    }
    if ($Action -ne 'previewCampaignAB') {
        if ($Ticket -cnotmatch '^[0-9a-f]{64}$') { throw 'A fresh preview is required.' }
        $payload.Preview_Token = $Ticket
        if ($Action -eq 'approveCampaignAB') {
            $payload.confirmApproval = 'APPROVE-' + $Plan.Key
            $payload.Approved_By = $Approver
        } else {
            $payload.confirmSend = 'SEND-' + $Plan.Key
        }
    }
    $ptr = [IntPtr]::Zero
    $bytes = $null
    try {
        $ptr = [Runtime.InteropServices.Marshal]::SecureStringToBSTR($secretInput)
        $payload.token = [Runtime.InteropServices.Marshal]::PtrToStringBSTR($ptr)
        $bytes = [Text.Encoding]::UTF8.GetBytes(($payload | ConvertTo-Json -Depth 5 -Compress))
        try {
            $reply = Invoke-RestMethod -Method Post -Uri $endpoint -Body $bytes -ContentType 'application/json; charset=utf-8' -TimeoutSec 360 -ErrorAction Stop
        } catch {
            $http = $_.Exception.Response.StatusCode
            if ($http) { throw ('Web request failed with HTTP ' + [int]$http + '.') }
            throw 'No reliable server response. The connection failed or timed out.'
        }
        if ($reply -is [string]) {
            $raw = $reply.Trim().TrimStart([char]65279).TrimStart()
            if ($raw.StartsWith('<')) { throw 'Google returned HTML. Check web app deployment and access.' }
            try { $reply = ConvertFrom-Json -InputObject $raw -ErrorAction Stop }
            catch { throw 'Invalid JSON from the web app.' }
        }
        if ($null -eq $reply -or $reply -is [array] -or $reply.success -isnot [bool]) {
            throw 'Incomplete response. Check the deployed web app version.'
        }
        if (!$reply.success -and !($Action -eq 'sendCampaignBatch' -and $null -ne $reply.Results)) {
            $reason = $reply.error
            if ($reason -isnot [string]) { $reason = $reason.message }
            if (!$reason) { $reason = $reply.message }
            if (!$reason) { $reason = 'Operation rejected by Apps Script.' }
            $reason = ([string]$reason).Replace($payload.token,'[hidden]')
            if ($reason -match 'Unauthorized') { throw 'Authentication failed. Check API_SECRET locally.' }
            throw (Format-NovaMessage $reason)
        }
        if ($reply.Campaign_ID -cne $Plan.Id -or
            ($Action -ne 'approveCampaignAB' -and $reply.Campaign_Type -cne ('Campaign_' + $Plan.Key))) {
            throw 'Unexpected campaign in server response.'
        }
        return $reply
    } finally {
        if ($ptr -ne [IntPtr]::Zero) { [Runtime.InteropServices.Marshal]::ZeroFreeBSTR($ptr) }
        if ($null -ne $bytes) { [Array]::Clear($bytes, 0, $bytes.Length) }
        $payload.Clear()
    }
}

function Test-NovaCount($Number) {
    return (($Number -is [int] -or $Number -is [long]) -and $Number -ge 0)
}

function Get-NovaPreview($Plan) {
    $p = Invoke-NovaAction -Plan $Plan -Action 'previewCampaignAB'
    foreach ($field in 'Read_Only','valid','Approved','Schedule_Ready','Can_Approve','Can_Send') {
        if ($p.$field -isnot [bool]) { throw ('Preview missing a valid ' + $field + ' field.') }
    }
    foreach ($field in 'Max_Recipients','Would_Send','Remaining_Eligible','Needs_Review_Count','Property_Count') {
        if (!(Test-NovaCount $p.$field)) { throw ('Invalid preview count for ' + $field + '.') }
    }
    if (!$p.Read_Only -or $p.Segment -cne 'Batch_002' -or $p.Template_ID -cne $Plan.Template -or
        $p.Content_Hash -cnotmatch '^[0-9a-f]{64}$' -or $p.Preview_Token -cnotmatch '^[0-9a-f]{64}$' -or
        $p.Max_Recipients -ne $BatchSize -or $p.Would_Send -gt $BatchSize -or
        $p.Recipients -isnot [array] -or $p.Recipients.Count -ne $p.Would_Send -or
        $p.Would_Send -ne [Math]::Min([long]$BatchSize,[long]$p.Remaining_Eligible) -or
        $p.Property_Count -lt 1 -or $p.Property_Count -gt 12 -or
        [string]::IsNullOrWhiteSpace($p.Preview_HTML) -or [string]::IsNullOrWhiteSpace($p.Subject)) {
        throw 'Preview does not match the expected template, segment, content or batch. Check the deployment.'
    }
    $ids = @{}
    $addresses = @{}
    foreach ($person in $p.Recipients) {
        if ($person.Email -notmatch '^[^@;,<>\s\x00-\x1f]+@[^@;,<>\s\x00-\x1f]+\.[^@;,<>\s\x00-\x1f]+$' -or
            $person.Contact_ID -notmatch '^[a-zA-Z0-9_-]+$' -or
            $ids.ContainsKey($person.Contact_ID) -or $addresses.ContainsKey($person.Email)) {
            throw 'Preview contains an invalid or repeated recipient. Check Contacts.'
        }
        $ids[$person.Contact_ID] = $true
        $addresses[$person.Email] = $true
    }
    return $p
}

function Show-NovaBatch($Plan,$Preview) {
    $p = $Preview
    Write-Host ''
    Write-Host ('Campaign {0} | {1} | {2} | {3}' -f $Plan.Key,$Plan.Id,$p.Segment,$p.Campaign_Status) -ForegroundColor Cyan
    Write-Host ('Subject: ' + (Format-NovaMessage $p.Subject))
    Write-Host ('Template: {0} v{1} | Properties: {2} | Images: {3}' -f $p.Template_ID,$p.Template_Version,$p.Property_Count,$p.Images_Configured)
    Write-Host ('Eligible remaining: {0} | In this batch: {1} | Needs review: {2}' -f $p.Remaining_Eligible,$p.Would_Send,$p.Needs_Review_Count)
    Write-Host ('Valid: {0} | Can approve: {1} | Approved: {2} | Schedule ready: {3} | Can send: {4}' -f $p.valid,$p.Can_Approve,$p.Approved,$p.Schedule_Ready,$p.Can_Send)
    foreach ($set in 'Exclusions','Enquiry_Issues') {
        if ($null -ne $p.$set) {
            foreach ($field in $p.$set.PSObject.Properties) {
                Write-Host ('  {0} - {1}: {2}' -f $set,$field.Name,$field.Value)
            }
        }
    }
    foreach ($reason in $p.Validation_Errors) { Write-Warning (Format-NovaMessage $reason) }
    if ($p.Exclusions.Missing_confirmed_subscription) {
        Write-Host 'Check Contacts column L against the original confirmed request and timestamp. Status alone is insufficient.' -ForegroundColor Yellow
    }
    foreach ($person in $p.Recipients) {
        $tag = ''
        if ($person.Contact_ID -eq 'NE-C000002') { $tag = '  [previous test contact]' }
        Write-Host ('  {0}  {1}{2}' -f $person.Contact_ID,$person.Email,$tag)
    }
}

function Show-NovaHtml($Preview) {
    if ($SendConfirm) { return } # Skip interactive HTML prompt when running in automated loop mode
    if ((Read-Host 'Type OPEN to view the local HTML preview (may load remote images) or press Enter to continue') -cne 'OPEN') { return }
    $path = Join-Path ([IO.Path]::GetTempPath()) ('NovaPreview-' + [guid]::NewGuid().ToString('N') + '.html')
    $guard = '<meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="default-src ''none''; img-src https: data:; style-src ''unsafe-inline''; base-uri ''none''; form-action ''none''"><meta name="referrer" content="no-referrer">'
    [IO.File]::WriteAllText($path,($guard + $Preview.Preview_HTML),[Text.UTF8Encoding]::new($false))
    Write-Host ('Local preview saved to ' + $path)
    Start-Process -FilePath $path
}

function Get-NovaListKey($Preview) {
    return (($Preview.Recipients | ForEach-Object { $_.Contact_ID + ':' + $_.Email }) -join ',')
}

function Test-NovaReady($Preview) {
    return ($Preview.valid -and $Preview.Would_Send -gt 0 -and $Preview.Schedule_Ready -and
        $Preview.Needs_Review_Count -eq 0 -and !$Preview.Validation_Errors -and
        $Preview.Campaign_Status -cin @('Draft','Approved','Sending'))
}

function Show-NovaResult($Reply,$Preview) {
    foreach ($field in 'Sent_This_Batch','Skipped','Failed_This_Batch','Needs_Review_Count','Remaining') {
        if (!(Test-NovaCount $Reply.$field)) { throw 'Incomplete send result.' }
    }
    if ($Reply.Results -isnot [array] -or $Reply.Results.Count -gt $Preview.Would_Send) {
        throw 'Unexpected number of send results.'
    }
    $sent = 0
    for ($i = 0; $i -lt $Reply.Results.Count; $i++) {
        $item = $Reply.Results[$i]
        $person = $Preview.Recipients[$i]
        if ($item.Email -cne $person.Email -or $item.Contact_ID -cne $person.Contact_ID) {
            throw 'The response does not match the previewed recipient list.'
        }
        Write-Host ('  {0}  {1}  {2}' -f $item.Contact_ID,$item.Email,$item.Status)
        if ($item.Status -ceq 'Sent' -and ![string]::IsNullOrWhiteSpace($item.SES_Message_ID)) {
            $sent++
            $sentHere[$item.Email] = $true
        }
    }
    Write-Host ('SES acceptances with message IDs: {0} | Skipped: {1} | Failed: {2} | Needs review: {3} | Remaining: {4}' -f $sent,$Reply.Skipped,$Reply.Failed_This_Batch,$Reply.Needs_Review_Count,$Reply.Remaining)
    if (!$Reply.success -or $Reply.Needs_Review_Count -or $Reply.Failed_This_Batch -or $Reply.Skipped -or
        $sent -ne $Reply.Sent_This_Batch -or $sent -ne $Preview.Would_Send) {
        throw 'The batch did not finish cleanly. Some messages may already have been accepted.'
    }
    Write-Host ('Campaign status: ' + $Reply.Campaign_Status) -ForegroundColor Green
}

try {
    Write-Host ('Nova Estates | Production | Batch_002 | Up to {0} per campaign' -f $BatchSize) -ForegroundColor Cyan

    # Gather loop inputs once before starting
    if ($Loops -lt 1) {
        $loopRaw = Read-Host 'Enter number of loops (e.g. 1, 3, 5)'
        if (![int]::TryParse($loopRaw, [ref]$Loops) -or $Loops -lt 1) {
            throw 'Number of loops must be a positive integer.'
        }
    }
    if (!$secretInput -or !$secretInput.Length) {
        $secretInput = Read-Host 'Enter API_SECRET locally' -AsSecureString
        if (!$secretInput.Length) { throw 'No API_SECRET entered.' }
    }
    if (!$PreviewOnly -and [string]::IsNullOrWhiteSpace($SendConfirm)) {
        $SendConfirm = (Read-Host 'Enter send confirmation string (e.g. SEND-A) to auto-confirm each loop, or press Enter to confirm manually each time').Trim()
    }

    for ($loop = 1; $loop -le $Loops; $loop++) {
        Write-Host ''
        Write-Host ("==================== LOOP $loop OF $Loops ====================") -ForegroundColor Magenta
        $previews.Clear()
        $acceptedThisLoop = 0

        # Fetch every selected preview before doing any write.
        foreach ($plan in $plans) {
            $phase = "Loop $loop - Preview " + $plan.Id
            $p = Get-NovaPreview $plan
            $previews[$plan.Key] = $p
            Show-NovaBatch $plan $p
        }

        if ($plans.Count -eq 2) {
            $aAddresses = @($previews['A'].Recipients | ForEach-Object { $_.Email })
            $overlap = @($previews['B'].Recipients | Where-Object { $aAddresses -contains $_.Email })
            if ($overlap.Count) {
                Write-Warning 'The following addresses are in BOTH previews. Sending both batches would send each of them two emails.'
                foreach ($person in $overlap) { Write-Host ('  ' + $person.Email) }
            }
        }

        if (!$PreviewOnly) {
            $anySentOrReady = $false
            foreach ($plan in $plans) {
                $key = $plan.Key
                $p = $previews[$key]
                $phase = "Loop $loop - Review " + $plan.Id
                Write-Host ''
                Write-Host ('Production {0} | {1}' -f $key,$plan.Id) -ForegroundColor Cyan

                if (!(Test-NovaReady $p)) {
                    Write-Warning 'Batch blocked, empty or not yet scheduled to send. No approval or send requested for this campaign.'
                    continue
                }
                if ($p.Would_Send -eq 1 -and $p.Recipients[0].Contact_ID -eq 'NE-C000002' -and !$AllowInternalOnly) {
                    Write-Warning 'Only the previous test contact is selected. Skipping this production batch.'
                    continue
                }
                if (!$p.Can_Send -and !$p.Can_Approve) {
                    Write-Warning 'The server has not allowed approval or sending. Skipping this campaign.'
                    continue
                }
                if ($key -eq 'A') {
                    Write-Host 'Check that each recipient requested property details within 30 days. Column W must contain a genuine enquiry reference.' -ForegroundColor Yellow
                }
                if ($p.Recipients.Contact_ID -contains 'NE-C000004') {
                    Write-Warning 'Verify the previous address mismatch for NE-C000004 in Consent_History before proceeding.'
                }
                $repeat = @($p.Recipients | Where-Object { $sentHere.ContainsKey($_.Email) })
                if ($repeat.Count) {
                    Write-Warning 'These recipients already received an SES acceptance earlier in this run:'
                    foreach ($entry in $repeat) { Write-Host ('  ' + $entry.Email) }
                    if ((Read-Host 'Type BOTH to include them in this campaign too, or Enter to skip') -cne 'BOTH') {
                        Write-Host "Skipped Campaign $key."
                        continue
                    }
                }

                Show-NovaHtml $p

                if (!$p.Can_Send) {
                    if (!$p.Can_Approve -or $p.Campaign_Status -cnotin @('Draft','Approved')) {
                        Write-Warning 'Approval is unavailable. Skipped.'
                        continue
                    }
                    $approve = 'APPROVE-' + $key
                    if ((Read-Host "Type $approve to approve this content for $($plan.Id), or Enter to skip") -cne $approve) {
                        Write-Host "Skipped $key. No approval or send requested."
                        continue
                    }
                    $by = ([string](Read-Host 'Enter the actual approver name')).Trim()
                    if (!$by -or $by -match '^[=+@-]|[\x00-\x1f]') {
                        Write-Warning 'A valid approver name is required. Skipping this campaign.'
                        continue
                    }
                    $phase = "Loop $loop - Approval " + $plan.Id
                    $atRisk = 'approval'
                    $ack = Invoke-NovaAction -Plan $plan -Action 'approveCampaignAB' -Ticket $p.Preview_Token -Approver $by
                    if (!$ack.success -or $ack.Campaign_Status -cne 'Approved' -or
                        $ack.Approved_Content_Hash -cne $p.Content_Hash -or
                        !(Test-NovaCount $ack.Emails_Sent) -or $ack.Emails_Sent -ne 0) {
                        throw 'Approval response could not be verified.'
                    }
                    $atRisk = ''
                    Write-Host 'Approval recorded. No email sent by approval. Checking the new preview.'
                    $phase = "Loop $loop - After approval " + $plan.Id
                    $fresh = Get-NovaPreview $plan
                    if ($fresh.Content_Hash -cne $p.Content_Hash -or $fresh.Subject -cne $p.Subject -or
                        (Get-NovaListKey $fresh) -cne (Get-NovaListKey $p)) {
                        throw 'Content or recipients changed after approval. No batch sent for this campaign. Preview again.'
                    }
                    $p = $fresh
                }

                if (!(Test-NovaReady $p) -or !$p.Approved -or !$p.Can_Send -or $p.Campaign_Status -cnotin @('Approved','Sending')) {
                    Show-NovaBatch $plan $p
                    Write-Warning 'The campaign is not cleared to send. Skipped.'
                    continue
                }

                $phase = "Loop $loop - Final confirmation " + $plan.Id
                Show-NovaBatch $plan $p
                $send = 'SEND-' + $key

                # Use pre-supplied SendConfirm if it matches, otherwise prompt manually
                if ($SendConfirm -ceq $send) {
                    Write-Host "Auto-confirmed with input '$SendConfirm' for $($p.Would_Send) email(s)." -ForegroundColor Green
                } else {
                    if ((Read-Host "Type $send to send $($p.Would_Send) real email(s) for $($plan.Id), or Enter to skip") -cne $send) {
                        Write-Host "Skipped send for $key. Existing approval stays on record."
                        continue
                    }
                }

                $phase = "Loop $loop - Send " + $plan.Id
                $atRisk = 'send'
                $result = Invoke-NovaAction -Plan $plan -Action 'sendCampaignBatch' -Ticket $p.Preview_Token
                Show-NovaResult $result $p
                $acceptedThisLoop += $result.Sent_This_Batch
                $totalAccepted += $result.Sent_This_Batch
                $atRisk = ''
                $anySentOrReady = $true
            }

            Write-Host ''
            Write-Host ("Loop $loop complete: SES accepted $acceptedThisLoop email(s) this loop (Total: $totalAccepted).") -ForegroundColor Cyan

            if (!$anySentOrReady -and $loop -lt $Loops) {
                Write-Host 'No batches were ready/sent in this loop. Stopping remaining loops early.' -ForegroundColor Yellow
                break
            }

            if ($loop -lt $Loops) {
                Write-Host 'Waiting 30 seconds before starting the next loop...' -ForegroundColor DarkGray
                Start-Sleep -Seconds 30
            }
        } else {
            Write-Host 'Read-only preview complete. No approvals or sends requested.'
            if ($loop -lt $Loops) {
                Write-Host 'Waiting 30 seconds before starting the next loop...' -ForegroundColor DarkGray
                Start-Sleep -Seconds 30
            }
        }
    }

    Write-Host ''
    Write-Host ("All done. Total SES accepted email(s) this run: $totalAccepted. Inbox delivery is unconfirmed.") -ForegroundColor Green
} catch {
    $exitCode = 1
    Write-Warning ($phase + ' stopped. ' + (Format-NovaMessage $_.Exception.Message))
    if ($atRisk -eq 'send') {
        Write-Warning 'The outcome may be partial or unknown. Check Email_Logs and SES for this campaign before another attempt. No automatic retry.'
    } elseif ($atRisk -eq 'approval') {
        Write-Warning 'Check Campaigns for a recorded approval. No send request was made for this campaign.'
    }
    if ($totalAccepted) { Write-Host "Earlier completed batches had $totalAccepted SES acceptance(s)." }
} finally {
    if ($secretInput) { $secretInput.Dispose() }
    $previews.Clear()
    Remove-Variable secretInput,p,fresh,result,ack -ErrorAction SilentlyContinue
}
exit $exitCode
