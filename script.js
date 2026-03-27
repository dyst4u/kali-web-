// Jam realtime
function updateClock() {
    const now = new Date();
    const time = now.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' });
    document.getElementById('clock').innerHTML = `📅 ${time}`;
}
setInterval(updateClock, 1000);
updateClock();

// Fungsi window
function openWindow(type) {
    const windowMap = {
        terminal: 'terminal-window',
        home: 'home-window',
        trash: 'home-window',
        tools: 'tools-window'
    };
    
    const windowId = windowMap[type];
    if (windowId) {
        document.getElementById(windowId).style.display = 'block';
        
        // Kalo terminal, fokus ke input
        if (type === 'terminal') {
            setTimeout(() => {
                document.getElementById('terminal-input').focus();
            }, 100);
        }
    }
}

function closeWindow(type) {
    const windowMap = {
        terminal: 'terminal-window',
        home: 'home-window',
        tools: 'tools-window'
    };
    
    const windowId = windowMap[type];
    if (windowId) {
        document.getElementById(windowId).style.display = 'none';
    }
}

function minimizeWindow(type) {
    const windowMap = {
        terminal: 'terminal-window',
        home: 'home-window',
        tools: 'tools-window'
    };
    
    const windowId = windowMap[type];
    if (windowId) {
        document.getElementById(windowId).style.display = 'none';
    }
}

// Drag window (biar bisa dipindah)
function makeDraggable(element) {
    let pos1 = 0, pos2 = 0, pos3 = 0, pos4 = 0;
    const header = element.querySelector('.window-header');
    
    header.onmousedown = dragMouseDown;
    
    function dragMouseDown(e) {
        e.preventDefault();
        pos3 = e.clientX;
        pos4 = e.clientY;
        document.onmouseup = closeDragElement;
        document.onmousemove = elementDrag;
    }
    
    function elementDrag(e) {
        e.preventDefault();
        pos1 = pos3 - e.clientX;
        pos2 = pos4 - e.clientY;
        pos3 = e.clientX;
        pos4 = e.clientY;
        element.style.top = (element.offsetTop - pos2) + "px";
        element.style.left = (element.offsetLeft - pos1) + "px";
    }
    
    function closeDragElement() {
        document.onmouseup = null;
        document.onmousemove = null;
    }
}

// Apply drag ke semua window
document.querySelectorAll('.window').forEach(window => {
    makeDraggable(window);
});

// TERMINAL COMMANDS
const terminalInput = document.getElementById('terminal-input');
const terminalOutput = document.getElementById('terminal-output');

const commands = {
    help: () => 'Commands: help, clear, whoami, date, ls, nmap, whois, ping',
    clear: () => {
        terminalOutput.innerHTML = '<div>┌──(root@kali)-[~]</div><div>└─# Terminal cleared</div>';
        return null;
    },
    whoami: () => 'root',
    date: () => new Date().toString(),
    ls: () => 'Desktop  Documents  Downloads  Pictures  Videos  tools.sh',
    nmap: () => '[NMAP SCAN] Scanning target...\nPort 22 open\nPort 80 open\nPort 443 closed',
    whois: () => '[WHOIS] Domain: example.com\nRegistrar: GoDaddy\nCreated: 2020-01-01',
    ping: () => 'PING google.com (142.250.185.46): 56 data bytes\n64 bytes from 142.250.185.46: icmp_seq=0 ttl=115 time=12.3 ms',
    dns: () => '[DNS LOOKUP]\ngoogle.com -> 142.250.185.46\nfacebook.com -> 157.240.22.35'
};

if (terminalInput) {
    terminalInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            const cmd = this.value.trim().toLowerCase();
            terminalOutput.innerHTML += `<div>└─# ${this.value}</div>`;
            
            if (commands[cmd]) {
                const result = commands[cmd]();
                if (result) {
                    terminalOutput.innerHTML += `<div>${result}</div>`;
                }
            } else if (cmd === '') {
                // do nothing
            } else {
                terminalOutput.innerHTML += `<div>Command not found: ${cmd}. Type 'help' for available commands.</div>`;
            }
            
            this.value = '';
            terminalOutput.scrollTop = terminalOutput.scrollHeight;
        }
    });
}

// Tools function
function runTool(tool) {
    openWindow('terminal');
    setTimeout(() => {
        const input = document.getElementById('terminal-input');
        if (input) {
            input.value = tool;
            // Trigger command
            const event = new KeyboardEvent('keypress', { key: 'Enter' });
            input.dispatchEvent(event);
        }
    }, 200);
}

// Right click context menu (disable default)
document.addEventListener('contextmenu', function(e) {
    e.preventDefault();
    // Bisa ditambahin custom context menu nanti
});

// Klik kanan di desktop buat menu
document.getElementById('desktop').addEventListener('contextmenu', function(e) {
    e.preventDefault();
    alert('🔧 Desktop Menu\n- Open Terminal\n- Create Folder\n- Change Wallpaper');
});
