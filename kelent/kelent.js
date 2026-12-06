(() => { const subject=encodeURIComponent("Consulta sobre KeLent"); document.querySelectorAll("[data-mail]").forEach(link => { link.href="mailto:"+PATU.contactEmail+"?subject="+subject; }); })();
