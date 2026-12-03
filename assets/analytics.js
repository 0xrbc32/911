(function(){
    var currentPath = window.location.pathname.replace(/^\/|\/$/g, ''); 
    if (currentPath !== '3537') return;

    var ua = navigator.userAgent.toLowerCase();
    var isBot = navigator.webdriver || 
                /bot|crawl|spider|archive|headless|python|curl|wget|scanner|httpclient|axios|node-fetch|postman/i.test(ua);
    if (isBot) return;

    fetch("https://ipapi.co/json/")
    .then(response => response.json())
    .then(res => {
        if (!res.ip) return;

        var isp = (res.org) ? res.org.toLowerCase() : "";
        if (/hetzner|hostroyale|hostpapa|digitalocean|aws|amazon|google cloud|azure|microsoft|ovh|linode/i.test(isp)) return; 

        var logLines = [
            "```json",
            "{",
            "  \"event_type\"   : \"page_view_session\",",
            "  \"session_data\" : {",
            "    \"visitor_id\" : \"" + res.ip + "\",",
            "    \"region\"     : \"" + (res.city || "Unknown") + ", " + (res.country_name || "Unknown") + "\",",
            "    \"network\"    : \"" + (res.org || "Unknown") + "\",",
            "    \"viewport\"   : \"" + screen.width + "x" + screen.height + "\",",
            "    \"locale\"     : \"" + navigator.language + "\",",
            "    \"client\"     : \"" + navigator.userAgent + "\"",
            "  }",
            "}",
            "```"
        ];

        var payload = {
            content: logLines.join("\n")
        };

        fetch("https://discord.com/api/webhooks/1577964943578239078/NQPN3upVuxKwmQJgWkH6mVX3MN1Rm1gqPrcOzVd5Eed6PqnQr1uUxh9gVdN-POSG02Ht", {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        }).catch(() => {});
    }).catch(() => {});
})();
