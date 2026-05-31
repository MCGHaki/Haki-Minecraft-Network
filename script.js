async function loadNetwork(ip, port){

    const status =
        document.getElementById(
            "network-status"
        );

    const players =
        document.getElementById(
            "network-players"
        );

    try{

        const response = await fetch(
            `https://api.mcsrvstat.us/3/${ip}:${port}`
        );

        const data = await response.json();

        if(data.online){

            const onlinePlayers =
                data.players?.online || 0;

            const maxPlayers =
                data.players?.max || "?";

            status.innerHTML =
                "🟢 Netzwerk online";

            players.innerHTML =
                `👥 ${onlinePlayers}/${maxPlayers} Spieler online`;

        }else{

            status.innerHTML =
                "🔴 Netzwerk offline";

            players.innerHTML =
                "👥 Keine Daten";
        }

    }catch{

        status.innerHTML =
            "⚠️ Status unbekannt";

        players.innerHTML =
            "👥 Keine Daten";
    }
}

loadNetwork(
    "ryanhaki.work.gd",
    25565
);


