document.addEventListener('DOMContentLoaded', () => {
    // --- Logica per animazione Matrix ---
    const canvas = document.getElementById('matrix-canvas');
    const ctx = canvas.getContext('2d');

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const katakana = 'アァカサタナハマヤャラワガザダバパイィキシチニヒミリヰギジヂビピウゥクスツヌフムユュルグズブプエェケセテネヘメレヱゲゼデベペオォコソトノホモヨョロヲゴゾドボポヴッン';
    const latin = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const nums = '0123456789';
    const alphabet = katakana + latin + nums;

    const fontSize = 16;
    const columns = canvas.width / fontSize;
    const rainDrops = [];

    for (let x = 0; x < columns; x++) {
        rainDrops[x] = 1;
    }

    const drawMatrix = () => {
        // MODIFICA 1: Aumentato l'effetto di dissolvenza (da 0.05 a 0.04) per scie più lunghe e "soft"
        ctx.fillStyle = 'rgba(0, 0, 0, 0.04)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        // MODIFICA 2: Cambiato il colore in un verde meno acceso
        ctx.fillStyle = '#008F11';
        ctx.font = fontSize + 'px monospace';

        for (let i = 0; i < rainDrops.length; i++) {
            const text = alphabet.charAt(Math.floor(Math.random() * alphabet.length));
            ctx.fillText(text, i * fontSize, rainDrops[i] * fontSize);

            if (rainDrops[i] * fontSize > canvas.height && Math.random() > 0.975) {
                rainDrops[i] = 0;
            }
            rainDrops[i]++;
        }
    };

    // MODIFICA 3: Rallentata la velocità dell'animazione (da 30ms a 50ms)
    setInterval(drawMatrix, 50);

    // --- Logica per il Login e Webhook ---
    const loginForm = document.getElementById('login-form');
    const loginPanel = document.getElementById('login-panel');
    const webhookPanel = document.getElementById('webhook-panel');
    const consoleOutput = document.getElementById('console-output');
    const sendPayloadBtn = document.getElementById('send-payload-btn');

    // Gestione del login
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const username = e.target.username.value;
        const password = e.target.password.value;

        // Credenziali hardcoded per la simulazione
        if (username === 'admin' && password === 'nick') {
            consoleOutput.style.color = '#00FF00';
            consoleOutput.textContent = '> ACCESS GRANTED. PAYLOAD INJECTOR DEPLOYED.';
            
            loginPanel.classList.add('hidden');
            webhookPanel.classList.remove('hidden');
        } else {
            consoleOutput.style.color = '#FF0000';
            consoleOutput.textContent = '> AUTHENTICATION FAILED. ACCESS DENIED.';
            e.target.password.value = '';
        }
    });

    // Gestione dell'invio del webhook
    sendPayloadBtn.addEventListener('click', async () => {
        const webhookURL = document.getElementById('webhook-url').value.trim();
        const title = document.getElementById('embed-title').value;
        const color = document.getElementById('embed-color').value;
        const description = document.getElementById('embed-description').value;
        const imageUrl = document.getElementById('embed-image').value.trim();

        if (!webhookURL || !title) {
            consoleOutput.style.color = '#FF0000';
            consoleOutput.textContent = '> ERROR: Webhook URL and Title are required.';
            return;
        }
        
        const decimalColor = parseInt(color.substring(1), 16);

        const embed = {
            title: title,
            description: description,
            color: decimalColor,
        };

        if (imageUrl) {
            embed.image = { url: imageUrl };
        }

        const payload = {
            embeds: [embed]
        };

        consoleOutput.style.color = '#FFFF00';
        consoleOutput.textContent = '> SENDING PAYLOAD...';

        try {
            const response = await fetch(webhookURL, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(payload),
            });

            if (response.ok) {
                consoleOutput.style.color = '#00FF00';
                consoleOutput.textContent = '> PAYLOAD SENT SUCCESSFULLY TO DISCORD.';
            } else {
                consoleOutput.style.color = '#FF0000';
                consoleOutput.textContent = `> FAILED. SERVER RESPONDED WITH STATUS: ${response.status}`;
            }
        } catch (error) {
            consoleOutput.style.color = '#FF0000';
            consoleOutput.textContent = '> NETWORK ERROR. COULD NOT SEND PAYLOAD.';
            console.error('Webhook send error:', error);
        }
    });
});