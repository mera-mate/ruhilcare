$root = Split-Path -Parent $PSScriptRoot
$files = Get-ChildItem -Path "$root\pages\services\*.html"

$sectionOld = 'section id="register-interest" class="relative overflow-hidden border-t border-border bg-primary text-primary-foreground py-20"'
$sectionNew = 'section id="register-interest" class="service-enquiry relative overflow-hidden border-t border-border bg-primary text-primary-foreground py-16 md:py-20"'

$formOld = 'class="rounded-3xl bg-card p-8 shadow-2xl lg:p-10"'
$formNew = 'class="service-enquiry-form rounded-3xl border border-border/80 bg-card p-8 shadow-card lg:p-10"'

$gridOld = 'class="mt-12 grid items-stretch gap-8 lg:grid-cols-12"'
$gridNew = 'class="service-enquiry__grid mt-12 grid gap-8 lg:grid-cols-12"'

$headerOld = @'
              <div class="mb-8 flex items-center gap-3 border-b border-border pb-6">
                <div class="rounded-lg bg-accent/10 p-2"><i data-lucide="file-edit" class="h-6 w-6 text-accent"></i></div>
                <p class="text-lg font-semibold text-primary">Enquiring about
'@

$headerNew = @'
              <div class="service-enquiry-form__header">
                <div class="service-enquiry-form__header-icon"><i data-lucide="file-edit" class="h-6 w-6"></i></div>
                <p class="service-enquiry-form__title">Enquiring about
'@

$labelOld = '<span class="mb-1.5 block text-xs font-medium uppercase tracking-wider text-foreground/60">'
$labelNew = '<span class="service-enquiry-field__label">'

$inputOld = 'class="w-full rounded-xl border border-border bg-muted/50 px-4 py-3.5 text-sm focus:border-accent focus:outline-none focus:ring-4 focus:ring-accent/10"'
$inputNew = 'class="service-enquiry-input"'

$selectOld = 'class="w-full rounded-xl border border-border bg-muted/50 px-4 py-3.5 text-sm focus:border-accent focus:outline-none"'
$selectNew = 'class="service-enquiry-input"'

$textareaOld = 'class="w-full resize-none rounded-xl border border-border bg-muted/50 px-4 py-3.5 text-sm focus:border-accent focus:outline-none focus:ring-4 focus:ring-accent/10"'
$textareaNew = 'class="service-enquiry-input resize-none"'

$actionsOld = @'
                <div class="md:col-span-2 mt-2">
                  <button type="submit" class="group inline-flex w-full items-center justify-center gap-3 rounded-xl bg-accent px-10 py-4 text-sm font-bold text-accent-foreground shadow-xl hover:bg-accent/90 sm:w-auto">Send enquiry <i data-lucide="send" class="h-5 w-5 transition-transform group-hover:translate-x-1"></i></button>
                  <p class="mt-4 text-[10px] font-medium uppercase tracking-widest text-muted-foreground">By submitting, you agree to be contacted by Ruhil Care regarding this enquiry.</p>
                </div>
'@

$actionsNew = @'
                <div class="md:col-span-2">
                  <div class="service-enquiry-form__actions">
                    <button type="submit" class="group inline-flex shrink-0 items-center justify-center gap-2.5 rounded-xl bg-accent px-8 py-3.5 text-sm font-bold text-accent-foreground shadow-lg transition hover:bg-accent/90">
                      Send enquiry <i data-lucide="send" class="h-4 w-4 transition-transform group-hover:translate-x-0.5"></i>
                    </button>
                    <p class="service-enquiry-form__disclaimer">By submitting, you agree to be contacted by Ruhil Care regarding this enquiry. We respect your privacy and never share your details.</p>
                  </div>
                </div>
'@

$successOld = 'id="register-success" class="hidden rounded-3xl border border-accent/40 bg-card p-10 text-center shadow-2xl"'
$successNew = 'id="register-success" class="service-enquiry-success hidden rounded-3xl border border-accent/40 bg-card p-10 text-center shadow-card"'

$asideOld = 'class="flex h-full flex-col rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-2xl lg:p-10"'
$asideNew = 'class="service-enquiry-contact"'

$contactCardOld = 'class="flex items-center gap-4 rounded-2xl border border-white/5 bg-white/5 p-4"'
$contactCardNew = 'class="service-enquiry-contact__card"'

$contactCardStartOld = 'class="flex items-start gap-4 rounded-2xl border border-white/5 bg-white/5 p-4"'
$contactCardStartNew = 'class="service-enquiry-contact__card items-start"'

$phoneLinkOld = 'class="flex items-center gap-4 rounded-2xl border border-white/5 bg-white/5 p-4 hover:bg-white/10"'
$phoneLinkNew = 'class="service-enquiry-contact__card"'

$emailLinkOld = 'class="flex items-center gap-4 rounded-2xl border border-white/5 bg-white/5 p-4 hover:bg-white/10"'
$emailLinkNew = 'class="service-enquiry-contact__card"'

$iconOld = 'class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent/15 text-accent"'
$iconNew = 'class="service-enquiry-contact__icon"'

$avatarOld = 'class="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-accent to-accent/70 font-display text-base font-bold text-accent-foreground"'
$avatarNew = 'class="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-accent to-accent/70 font-display text-base font-bold text-accent-foreground"'

$labelPhoneOld = '<p class="text-[10px] font-bold uppercase tracking-wider text-white/50">Phone</p><p class="font-medium text-white">'
$labelPhoneNew = '<p class="service-enquiry-contact__label">Phone</p><p class="service-enquiry-contact__value">'

foreach ($file in $files) {
  $html = [System.IO.File]::ReadAllText($file.FullName)
  $orig = $html

  $html = $html.Replace($sectionOld, $sectionNew)
  $html = $html.Replace($formOld, $formNew)
  $html = $html.Replace($gridOld, $gridNew)
  $html = $html.Replace($headerOld, $headerNew)
  $html = $html.Replace($labelOld, $labelNew)
  $html = $html.Replace($inputOld, $inputNew)
  $html = $html.Replace($selectOld, $selectNew)
  $html = $html.Replace($textareaOld, $textareaNew)
  $html = $html.Replace($actionsOld, $actionsNew)
  $html = $html.Replace($successOld, $successNew)
  $html = $html.Replace($asideOld, $asideNew)
  $html = $html.Replace($phoneLinkOld, $phoneLinkNew)
  $html = $html.Replace($emailLinkOld, $emailLinkNew)
  $html = $html.Replace($contactCardStartOld, $contactCardStartNew)
  $html = $html.Replace($contactCardOld, $contactCardNew)
  $html = $html.Replace($iconOld, $iconNew)

  # Fix contact card labels
  $html = $html -replace '<p class="text-\[10px\] font-bold uppercase tracking-wider text-white/50">(Phone|Email|Office)</p><p class="font-medium(?: leading-relaxed)? text-white">', '<p class="service-enquiry-contact__label">$1</p><p class="service-enquiry-contact__value">'

  if ($html -ne $orig) {
    [System.IO.File]::WriteAllText($file.FullName, $html)
    Write-Host "updated $($file.Name)"
  }
}
