const App = {
    state: {
        plants: JSON.parse(localStorage.getItem('garden_db')) || [],
        currentView: 'scan'
    },

    init() {
        this.renderView();
        this.bindEvents();
        console.log("Neural System Initialized...");
    },

    bindEvents() {
        document.querySelectorAll('.nav-item').forEach(btn => {
            btn.onclick = () => {
                const view = btn.dataset.view;
                this.state.currentView = view;
                document.querySelectorAll('.nav-item').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                this.renderView();
            };
        });
    },

    renderView() {
        const container = document.getElementById('router-view');
        
        if (this.state.currentView === 'scan') {
            container.innerHTML = `
                <h1 style="font-size:32px">New Scan</h1>
                <div class="cam-box" id="cam-trigger">
                    <video id="webcam" autoplay playsinline style="width:100%; height:100%; object-fit:cover"></video>
                    <div class="laser" id="laser-line"></div>
                    <div id="overlay" style="position:absolute; inset:0; display:flex; align-items:center; justify-content:center">
                        <p>TAP TO ACTIVATE SENSORS</p>
                    </div>
                </div>
                <button id="scan-btn" style="width:100%; margin-top:20px; padding:20px; border-radius:20px; background:var(--neon); border:none; font-weight:900; display:none">EXECUTE ANALYISIS</button>
            `;
            this.initCamera();
        } 
        else if (this.state.currentView === 'garden') {
            container.innerHTML = `<h1>My Collection</h1><div id="grid" style="display:grid; grid-template-columns:1fr 1fr; gap:15px"></div>`;
            this.renderGarden();
        }
    },

    async initCamera() {
        const trigger = document.getElementById('cam-trigger');
        trigger.onclick = async () => {
            const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
            document.getElementById('webcam').srcObject = stream;
            document.getElementById('overlay').style.display = 'none';
            document.getElementById('scan-btn').style.display = 'block';
        };

        document.getElementById('scan-btn').onclick = () => {
            const laser = document.getElementById('laser-line');
            laser.style.display = 'block';
            laser.style.animation = 'scanning 2s infinite linear';
            
            setTimeout(() => {
                alert("Species Identified: Monstera Deliciosa");
                laser.style.display = 'none';
            }, 3000);
        };
    },

    renderGarden() {
        const grid = document.getElementById('grid');
        grid.innerHTML = this.state.plants.length ? "Plants loaded..." : "<p>Garden is empty.</p>";
    }
};

window.onload = () => App.init();
