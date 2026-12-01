
        /**
         * APP CONFIGURATION
         * Data-driven approach for multi-department support
         */
        const CONFIG = {
            departments: {
                PT: {
                    title: "LIQUID PENETRANT TEST REPORT",
                    formNo: "MSE/NDT/PT/001 Rev.2A",
                    fields: ["OWNER", "CLIENT", "LOCATION", "PROJECT NAME", "JOB NO", "REQUEST NO", "ITEM TESTED", "TEST PROCEDURE", "ACCEPTANCE SPEC", "TEST METHOD", "SURFACE CONDITION", "SURFACE TEMPERATURE", "MATERIAL", "TYPE OF PENETRANT", "METHOD OF APPLICATION", "REMOVER/CLEANER", "DWELLING TIME", "DEVELOPER", "DEVELOPING TIME", "LIGHT SOURCE INTENSITY", "LIGHT METER SERIAL NO"],
                    textareas: ["SCOPE OF EXAMINATION", "FINDINGS", "RESULT"],
                    columns: ["S/N", "TAID NO.", "LINE NO.", "JOINT NO", "SIZE", "SCH (THK)", "ROOT", "CAPPING", "WELDING PROCESS", "WPS NO", "WELD TYPE", "MAT'L", "DISTANCE FROM REFERENCE POINT(MM)", "TYPE OF INDICATION", "RESULT", "REMARKS"],
                    customHeaders: [
                        { text: "S/N", type: "normal", width: "40px" },
                        { text: "TAID NO.", type: "normal", width: "80px" },
                        { text: "LINE NO.", type: "normal", width: "80px" },
                        { text: "JOINT NO", type: "normal", width: "30px" },
                        { text: "SIZE", type: "normal", width: "25px" },
                        { text: "SCH (THK)", type: "normal", width: "30px" },
                        { text: "WELDING NO.", type: "group", subColumns: ["ROOT", "CAPPING"], width: "80px" },
                        { text: "WELDING PROCESS", type: "normal", width: "50px" },
                        { text: "WPS NO", type: "normal", width: "35px" },
                        { text: "WELD TYPE", type: "normal", width: "30px" },
                        { text: "MAT'L", type: "normal", width: "35px" },
                        { text: "DISTANCE FROM REFERENCE POINT(MM)", type: "normal", width: "60px" },
                        { text: "TYPE OF INDICATION", type: "normal", width: "45px" },
                        { text: "RESULT", type: "normal", width: "40px" },
                        { text: "REMARKS", type: "normal", width: "auto" }
                    ]
                },
                HT: {
                    title: "HARDNESS TEST REPORT",
                    formNo: "MSE/NDT/HT/001 Rev.2A",
                    fields: ["CLIENT", "OWNER", "LOCATION", "PROJECT TITLE", "WO NO", "SIZE/THK", "PROCEDURE", "MATERIAL", "MODEL", "SERIAL NO", "MEASUREMENT TYPE", "IMPACT DEVICE", "BLOCK HARDNESS", "SPECIFIED HARDNESS", "PM", "HAZ", "WELD", "HB", "ACCEPTANCE REFERENCE"],
                    textareas: ["SCOPE OF EXAMINATION", "NOTE"],
                    columns: ["S.NO", "DRAWING NO./SHT NO.", "JOINT NO", "SIZE (inch)", "SCH (THK)", "SPOT", "READING 1", "READING 2", "READING 3", "READING 4", "READING 5", "AVE-HB", "REMARKS"],
                    customHeaders: [
                        { text: "S.NO", type: "normal", width: "30px" },
                        { text: "DRAWING NO./SHT NO.", type: "normal", width: "auto" },
                        { text: "JOINT NO", type: "normal", width: "40px" },
                        { text: "SIZE (inch)", type: "normal", width: "40px" },
                        { text: "SCH (THK)", type: "normal", width: "40px" },
                        { text: "SPOT", type: "normal", width: "30px" },
                        { text: "READINGS (HB)", type: "group", subColumns: ["1", "2", "3", "4", "5"], width: "150px" },
                        { text: "AVE-HB", type: "normal", width: "40px" },
                        { text: "REMARKS", type: "normal", width: "auto" }
                    ]
                },
                MPT: {
                    title: "MAGNETIC PARTICLE TEST REPORT",
                    formNo: "MSE/NDT/MPT/001 Rev.2A",
                    fields: ["CLIENT", "OWNER", "CONTRACTOR", "LOCATION", "PROJECT TITLE", "REQUEST NO", "DESCRIPTION", "ITEM TESTED", "TEST PROCEDURE / DOC NO", "ACCEPTANCE SPEC", "TEST METHOD", "EQUIPMENT", "POLE SPACING", "CALIBRATION", "SURFACE CONDITION", "MATERIAL", "SURFACE TEMPERATURE", "CONTRAST PAINT", "LOT NO (PAINT)", "MAGNETIC INK", "LOT NO (INK)", "PARTICLE APPLICATION", "LIGHT METER SERIAL NO", "LIGHT/SOURCE INTENSITY"],
                    textareas: ["SCOPE OF EXAMINATION", "AREA OF EXAMINATION", "FINDINGS"],
                    columns: ["S/N", "ISO DRAWING", "LINE NO", "REV", "JOINT NO", "SIZE-THK", "MATERIAL", "WELDER NO", "WPS NO", "SHT NO", "WELDING PROCESS", "WELD TYPE", "Distance", "Type of Indication", "RESULT", "REMARKS"],
                    customHeaders: [
                        { text: "S/N", type: "normal", width: "30px" },
                        { text: "ISO DRAWING", type: "normal", width: "auto" },
                        { text: "LINE NO", type: "normal", width: "auto" },
                        { text: "JOINT NO", type: "normal", width: "40px" },
                        { text: "SIZE-THK", type: "normal", width: "50px" },
                        { text: "MATERIAL", type: "normal", width: "50px" },
                        { text: "WELDER NO", type: "normal", width: "50px" },
                        { text: "WPS NO", type: "normal", width: "50px" },
                        { text: "WELD TYPE", type: "normal", width: "50px" },
                        { text: "INDICATION", type: "group", subColumns: ["Distance", "Type"], width: "100px" },
                        { text: "RESULT", type: "normal", width: "50px" },
                        { text: "REMARKS", type: "normal", width: "auto" }
                    ]
                },
                PMI: {
                    title: "POSITIVE MATERIAL IDENTIFICATION",
                    formNo: "MSE/NDT/PMI/001 Rev.2A",
                    fields: [
                        "CLIENT", "SITE LOCATION", "PO NUMBER", "PROJECT NAME", "SALES ORDER",
                        "INSPECTION AND TEST PLAN NUMBER", "PART NUMBER", "SERIAL NUMBER (SFO)",
                        "DESCRIPTION OF EVENT", "TEST PROCEDURE", "ITEM TESTED",
                        "TOTAL POINTS", "PMI INSTRUMENT MANUFACTURER", "MODEL", "SERIAL NO",
                        "CALIBRATION DATE", "CALIBRATION DUE DATE", "SOURCE TYPE"
                    ],
                    textareas: [],
                    columns: ["Sr.No", "Part Number", "Serial Number (SFO)", "Reading No", "Item", "Design Material", "PMI Result", "Cr", "Ni", "Mo", "Nb", "Ti", "Acceptance (Yes/No)"],
                    customHeaders: [
                        { text: "Sr.No", type: "normal", width: "30px" },
                        { text: "Part Number", type: "normal", width: "80px" },
                        { text: "Serial Number (SFO)", type: "normal", width: "80px" },
                        { text: "Reading No", type: "normal", width: "50px" },
                        { text: "Item", type: "normal", width: "70px" },
                        { text: "Design Material", type: "normal", width: "80px" },
                        { text: "PMI Result", type: "normal", width: "80px" },
                        { text: "COMPOSITION (%)", type: "group", subColumns: ["Cr", "Ni", "Mo", "Nb", "Ti"], width: "180px" },
                        { text: "Acceptance (Yes/No)", type: "normal", width: "60px" }
                    ]
                },
                UTG: {
                    title: "ULTRASONIC THICKNESS GAUGING (UTG) REPORT",
                    formNo: "MSE/NDT/UTG/001 Rev.2A",
                    fields: ["OWNER", "CONTRACTOR", "PROJECT TITLE", "REQUEST NO", "TESTED ITEM", "PROCEDURE/DOC NO", "ACCEPTANCE CRITERIA", "LOCATION", "DATE OF TESTING", "MATERIAL", "THICKNESS", "INSTRUMENT NAME/MAKE", "INSTRUMENT MODEL", "INSTRUMENT S/NO", "INSTRUMENT CALIBRATION DATE", "PROBE MAKE/MODEL", "PROBE S/NO", "PROBE FREQUENCY", "PROBE CABLE TYPE & LENGTH", "SURFACE TEMPERATURE", "SURFACE CONDITION", "COUPLANT TYPE", "POST CLEANING", "TECHNIQUE", "REFERENCE STANDARD"],
                    textareas: ["ITEM TESTED", "RESULT"],
                    columns: ["SL NO", "ISO DRAWING NO", "LINE NO", "JOINT NO", "SHT NO", "SIZE", "SCH", "READINGS", "REMARKS"],
                    customHeaders: [
                        { text: "SL NO", type: "normal", width: "30px" },
                        { text: "ISO DRAWING / LINE NO", type: "group", subColumns: ["ISO NO", "LINE NO"], width: "150px" },
                        { text: "JOINT NO", type: "normal", width: "50px" },
                        { text: "SIZE/SCH", type: "group", subColumns: ["SIZE", "SCH"], width: "80px" },
                        { text: "READINGS", type: "group", subColumns: ["1", "2", "3", "4"], width: "120px" },
                        { text: "REMARKS", type: "normal", width: "auto" }
                    ]
                },
                UT: {
                    title: "ULTRASONIC TESTING REPORT",
                    formNo: "MSE/NDT/UT/001 Rev 1",
                    fields: [
                        "CLIENT & ADDRESS", "PROJECT TITLE", "REQUEST NO", "WPS NO",
                        "TESTED LOCATION", "DATE OF TESTING", "MATERIAL", "THICKNESS",
                        "EVALUATION LEVEL", "RECORDING LEVEL", "WELD TYPE / WELDING PROCESS",
                        "SURFACE CONDITION", "COUPLANT USED", "POST CLEANING METHOD",
                        "FLAW DETECTOR", "SERIAL NO", "SENSITIVITY VAL", "METHOD OF TESTING",
                        "CALIBRATION BLOCK", "SEARCH UNIT CABLE USED (TYPE & LENGTH)", "SENSITIVITY",
                        "UT WAS CARRIED OUT ON"
                    ],
                    textareas: [],
                    columns: [
                        "S/N", "Joint No.", "Root", "Cap", "Thick (mm)",
                        "Welding Process / WELD TYPE", "Total Weld Length (mm)", "Tested Length (mm)",
                        "Probe Angle", "Sound Path (mm)", "Amplitude (%)", "Depth From Face A",
                        "Repair Length (mm)", "Result", "Remarks"
                    ],
                    customHeaders: [
                        { text: "S/N", type: "normal", width: "30px" },
                        { text: "Joint No.", type: "normal", width: "45px" },
                        { text: "Welder No.", type: "group", subColumns: ["Root", "Cap"], width: "80px" },
                        { text: "Thick (mm)", type: "normal", width: "45px" },
                        { text: "Welding Process / WELD TYPE", type: "normal", width: "100px" },
                        { text: "Total Weld Length (mm)", type: "normal", width: "65px" },
                        { text: "Tested Length (mm)", type: "normal", width: "55px" },
                        { text: "Probe Angle", type: "normal", width: "40px" },
                        { text: "Sound Path (mm)", type: "normal", width: "50px" },
                        { text: "Amplitude (%)", type: "normal", width: "50px" },
                        { text: "Depth From Face A", type: "normal", width: "55px" },
                        { text: "Repair Length (mm)", type: "normal", width: "65px" },
                        { text: "Result", type: "normal", width: "45px" },
                        { text: "Remarks", type: "normal", width: "auto" }
                    ]
                }
            },
            signatures: ["Tested By :", "Reviewed by :", "Reviewed / Witness by :", "Reviewed / Witness by :"]
        };

        const app = {
            SCRIPT_URL: 'https://script.google.com/macros/s/AKfycbzvhb49pGt1RZwsJobtcFTnewWjPurwVCul1i0fMHd-d-CHVqHZWq4MkrCHh0KwbpHI/exec',
            driveClients: {},  // Cache: { dept: [clientName, ...] }
            loginTab: 'staff',
            autoSaveTimer: null,
            isSaving: false,

            state: {
                currentStep: 0,
                dept: 'PT',
                client: '',
                date: '',
                reportData: {},
                tableData: [],
                images: [],
                signatures: {},
                grid: { rows: 2, cols: 3 },
                folderId: null,
                reportNo: null, // Track which report folder we are in
                manualPageCount: 0,
                excelFileName: '',
                orientation: 'portrait',
                role: '',
                clientFilter: '',
                statusFilter: 'All'
            },
            selection: {
                isSelecting: false,
                cells: []
            },



            /** UTILITIES */
            isClientRole() {
                return this.state.role === 'client';
            },

            triggerAutoSave() {
                if (this.state.currentStep < 1 || this.state.currentStep > 4) return;

                const indicator = document.getElementById('auto-save-indicator');
                if (indicator) {
                    indicator.innerHTML = `<i class="fas fa-sync fa-spin" style="color: var(--secondary-gold);"></i> Typing...`;
                }

                clearTimeout(this.autoSaveTimer);
                this.autoSaveTimer = setTimeout(() => {
                    this.executeAutoSave();
                }, 4000);
            },

            async executeAutoSave() {
                if (this.isSaving) return;
                this.isSaving = true;

                const indicator = document.getElementById('auto-save-indicator');
                if (indicator) {
                    indicator.innerHTML = `<i class="fas fa-spinner fa-spin" style="color: var(--secondary-gold);"></i> Saving draft...`;
                }

                try {
                    this.captureData();

                    const processedSrcs = new Set();
                    const sanitizedImages = [];
                    this.state.images.forEach((img, idx) => {
                        if (img && img.src) {
                            if (!processedSrcs.has(img.src)) {
                                processedSrcs.add(img.src);
                                sanitizedImages[idx] = img;
                            }
                        }
                    });

                    const sigRoles = ["Tested_By", "Reviewed_By", "Reviewed_Witness_By_1", "Reviewed_Witness_By_2"];
                    const signatureImages = {};
                    const reportData = {};

                    for (let k in this.state.reportData) {
                        const cleanKey = k.toUpperCase().replace(/[^A-Z0-9]/g, '_');
                        reportData[cleanKey] = this.state.reportData[k];
                    }
                    reportData.date = this.state.date;
                    reportData.client = this.state.client;
                    reportData.DEPT = this.state.dept;
                    reportData.GRID_ROWS = this.state.grid.rows;
                    reportData.GRID_COLS = this.state.grid.cols;
                    reportData.ORIENTATION = this.state.orientation;

                    CONFIG.signatures.forEach((role, idx) => {
                        const sigId = `sig_${idx}`;
                        const sig = this.state.signatures[sigId] || {};
                        const key = sigRoles[idx];
                        reportData[key + '_NAME'] = sig.name || "";
                        reportData[key + '_LEVEL'] = sig.level || "";
                        if (sig.image) signatureImages[key] = sig.image;
                    });

                    const flatCols = this.getFlatColumns();
                    const exportTableData = this.state.tableData.map(row => {
                        const newRow = {};
                        flatCols.forEach((c, idx) => {
                            newRow[c] = row['col_' + idx] || '';
                        });
                        return newRow;
                    });

                    const payload = {
                        action: 'autoSaveReport',
                        dept: this.state.dept,
                        client: this.state.client,
                        date: this.state.date,
                        reportNo: this.state.reportNo,
                        tableData: exportTableData,
                        reportData: reportData,
                        signatures: this.state.signatures,
                        images: sanitizedImages,
                        signatureImages: signatureImages,
                        status: this.state.reports.find(r => r.folderId === this.state.folderId)?.status || "Pending"
                    };

                    const response = await this.callApi(payload);

                    if (response && response.status === 'success') {
                        if (response.folderId) this.state.folderId = response.folderId;
                        if (response.reportNo) this.state.reportNo = response.reportNo;

                        const now = new Date().toLocaleTimeString();
                        if (indicator) {
                            indicator.innerHTML = `<i class="fas fa-check-circle" style="color: #16a34a;"></i> Draft saved at ${now}`;
                        }
                    } else {
                        throw new Error(response ? response.message : "Auto-save failed");
                    }
                } catch (e) {
                    console.error("Auto-save failed:", e);
                    if (indicator) {
                        indicator.innerHTML = `<i class="fas fa-exclamation-triangle" style="color: var(--accent-red);"></i> Draft save failed`;
                    }
                } finally {
                    this.isSaving = false;
                }
            },



            setLoginTab(tab) {
                switchLoginTab(tab);
            },

            togglePasswordVisibility() {
                const input = document.getElementById('login-password');
                const icon = document.getElementById('password-toggle-eye');
                if (input && icon) {
                    if (input.type === 'password') {
                        input.type = 'text';
                        icon.classList.remove('fa-eye');
                        icon.classList.add('fa-eye-slash');
                    } else {
                        input.type = 'password';
                        icon.classList.remove('fa-eye-slash');
                        icon.classList.add('fa-eye');
                    }
                }
            },

            async handleLogin() {
                const loginBtn = document.getElementById('login-btn');
                if (loginBtn && loginBtn.disabled) return;

                const usernameInput = document.getElementById('login-username');
                const passwordInput = document.getElementById('login-password');
                const errorDiv = document.getElementById('login-error');

                if (errorDiv) errorDiv.style.display = 'none';

                const username = usernameInput ? usernameInput.value.trim() : '';
                const password = passwordInput ? passwordInput.value.trim() : '';

                if (!username || !password) {
                    if (errorDiv) {
                        errorDiv.innerText = 'Please enter both username and password';
                        errorDiv.style.display = 'block';
                    }
                    return;
                }

                // Show button-level loading spinner and disable the button
                if (loginBtn) {
                    loginBtn.disabled = true;
                    loginBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Signing In...';
                }

                try {
                    const response = await this.callApi({
                        action: 'login',
                        username: username,
                        password: password
                    });

                    if (response && response.status === 'success') {
                        this.state.role = response.role;
                        this.state.clientFilter = response.clientName || '';

                        // Session is not stored in localStorage to enforce logging in on reload

                        // Adjust UI based on credentials
                        const loginContainer = document.getElementById('login-container');
                        if (loginContainer) loginContainer.style.display = 'none';

                        const navCreate = document.getElementById('nav-create');
                        if (navCreate) navCreate.style.display = response.role === 'client' ? 'none' : 'flex';

                        const navSync = document.getElementById('nav-sync');
                        if (navSync) navSync.style.display = response.role === 'client' ? 'none' : 'flex';

                        // Refresh dashboard to display client summary rows
                        this.loadDashboardData();
                        this.showToast("Logged in successfully!");
                    } else {
                        if (errorDiv) {
                            errorDiv.innerText = response.message || 'Invalid credentials';
                            errorDiv.style.display = 'block';
                        }
                    }
                } catch (e) {
                    console.error(e);
                    if (errorDiv) {
                        errorDiv.innerText = 'Authentication error. Please check connection.';
                        errorDiv.style.display = 'block';
                    }
                } finally {
                    // Restore button state
                    if (loginBtn) {
                        loginBtn.disabled = false;
                        loginBtn.innerHTML = '<i class="fas fa-sign-in-alt"></i> Sign In';
                    }
                }
            },

            async handleForgotPassword() {
                const usernameInput = document.getElementById('login-username');
                const errorDiv = document.getElementById('login-error');
                if (errorDiv) errorDiv.style.display = 'none';

                const username = usernameInput ? usernameInput.value.trim() : '';
                if (!username) {
                    if (errorDiv) {
                        errorDiv.innerText = 'Please enter your Username / Login ID first';
                        errorDiv.style.display = 'block';
                    }
                    return;
                }

                this.showLoader(true, "RECOVERING PASSWORD... PLEASE WAIT");

                try {
                    const response = await this.callApi({
                        action: 'forgotPassword',
                        username: username
                    });

                    if (response && response.status === 'success') {
                        this.showToast(response.message || 'Recovery email sent!');
                        alert(response.message || 'Password recovery instructions have been emailed.');
                    } else {
                        if (errorDiv) {
                            errorDiv.innerText = response.message || 'Error executing forgot password';
                            errorDiv.style.display = 'block';
                        }
                    }
                } catch (e) {
                    console.error(e);
                    if (errorDiv) {
                        errorDiv.innerText = 'Communication error. Please check connection.';
                        errorDiv.style.display = 'block';
                    }
                } finally {
                    this.showLoader(false);
                }
            },

            handleLogout() {
                localStorage.removeItem('login-role');
                localStorage.removeItem('login-username');
                localStorage.removeItem('login-client');

                this.state.role = '';
                this.state.clientFilter = '';

                const loginContainer = document.getElementById('login-container');
                if (loginContainer) {
                    loginContainer.style.display = 'flex';
                }

                const usernameInput = document.getElementById('login-username');
                const passwordInput = document.getElementById('login-password');
                if (usernameInput) usernameInput.value = '';
                if (passwordInput) passwordInput.value = '';

                this.showDashboard();
                this.showToast("Logged out successfully!");
            },

            compressImage(base64, maxWidth = 1200, quality = 0.7, type = 'image/jpeg') {
                return new Promise((resolve) => {
                    if (!base64 || !base64.startsWith('data:image')) return resolve(base64);
                    const img = new Image();
                    img.onload = () => {
                        let width = img.width;
                        let height = img.height;
                        if (width > maxWidth) {
                            height = (height * maxWidth) / width;
                            width = maxWidth;
                        }
                        const canvas = document.createElement('canvas');
                        canvas.width = width;
                        canvas.height = height;
                        const ctx = canvas.getContext('2d');
                        ctx.drawImage(img, 0, 0, width, height);
                        resolve(canvas.toDataURL(type, quality));
                    };
                    img.src = base64;
                });
            },

            autoFitInput(input) {
                if (document.activeElement !== input) {
                    input.style.width = '100%';
                    input.style.position = 'static';
                    return;
                }
                const td = input.parentElement;

                // Use a temporary span to measure text width
                const span = document.createElement('span');
                span.style.visibility = 'hidden';
                span.style.position = 'absolute';
                span.style.whiteSpace = 'pre';
                span.style.font = window.getComputedStyle(input).font;
                span.innerText = input.value || input.placeholder || '';
                document.body.appendChild(span);
                const textWidth = span.offsetWidth + 25; // Add padding
                document.body.removeChild(span);

                // Expand if text is wider than cell
                const cellWidth = td.offsetWidth;
                if (textWidth > cellWidth) {
                    input.style.width = textWidth + 'px';
                } else {
                    input.style.width = '100%';
                }
            },

            toggleSidebar() {
                const sidebar = document.getElementById('sidebar');
                const overlay = document.getElementById('sidebar-overlay');
                if (window.innerWidth > 768) {
                    if (sidebar) {
                        sidebar.classList.toggle('collapsed');
                        localStorage.setItem('sidebar-collapsed', sidebar.classList.contains('collapsed'));
                    }
                } else {
                    if (sidebar) {
                        sidebar.classList.toggle('open');
                    }
                    if (overlay) {
                        overlay.classList.toggle('active');
                    }
                }
            },



            showDashboard() {
                document.body.classList.remove('wizard-mode-active');
                document.getElementById('wizard-container').style.display = 'none';
                document.getElementById('screen-success').classList.remove('active');
                document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));

                const homeScreen = document.getElementById('screen-home');
                if (homeScreen) homeScreen.classList.add('active');

                document.getElementById('screen-title').innerText = "Dashboard";

                const searchBar = document.querySelector('.top-bar-search');
                if (searchBar) searchBar.style.display = 'block';

                document.querySelectorAll('.sidebar .nav-item').forEach(item => item.classList.remove('active'));
                const navDashboard = document.getElementById('nav-dashboard');
                if (navDashboard) navDashboard.classList.add('active');

                if (window.innerWidth <= 768) {
                    const sidebar = document.getElementById('sidebar');
                    const overlay = document.getElementById('sidebar-overlay');
                    if (sidebar && sidebar.classList.contains('open')) {
                        sidebar.classList.remove('open');
                        overlay.classList.remove('active');
                    }
                }
            },

            init() {
                // Force light theme
                document.body.classList.add('light-theme');

                // Login session is not restored to enforce logging in on page load

                // Initialize sidebar collapsed state on desktop
                const savedSidebar = localStorage.getItem('sidebar-collapsed');
                if (window.innerWidth > 768 && savedSidebar === 'true') {
                    const sidebar = document.getElementById('sidebar');
                    if (sidebar) sidebar.classList.add('collapsed');
                }

                // Check if portal parameter is set to client to show client portal by default
                try {
                    const urlParams = new URLSearchParams(window.location.search);
                    const portalParam = urlParams.get('portal') || (window.GAS_PORTAL || '');
                    if (portalParam === 'client') {
                        switchLoginTab('client', true);
                    }
                } catch (e) {
                    console.warn("Could not parse query params: " + e.toString());
                }

                // Official Apps Script client-side way to retrieve URL parameters inside the sandboxed iframe
                try {
                    if (typeof google !== 'undefined' && google.script && google.script.url) {
                        google.script.url.getLocation((loc) => {
                            const portalParam = loc.parameter.portal || (loc.parameters && loc.parameters.portal && loc.parameters.portal[0]) || '';
                            if (portalParam === 'client') {
                                switchLoginTab('client', true);
                            }
                        });
                    }
                } catch (e) {
                    console.warn("Apps Script url location check failed: " + e.toString());
                }

                document.getElementById('home-date').valueAsDate = new Date();
                this.renderDeptCards();

                this.setupSignatureCanvas();
                this.setupAutocomplete();

                // Context Menu for Table Headers
                document.addEventListener('contextmenu', (e) => {
                    if (e.target.tagName === 'TH' && e.target.closest('#table-head') && !e.target.classList.contains('no-print')) {
                        e.preventDefault();
                        this.selectedTh = e.target;
                        const menu = document.getElementById('th-context-menu');
                        menu.style.display = 'block';
                        menu.style.left = e.clientX + 'px';
                        menu.style.top = e.clientY + 'px';
                    }
                });
                document.addEventListener('click', () => {
                    const menu = document.getElementById('th-context-menu');
                    if (menu) menu.style.display = 'none';
                });

                // Close sidebar on click outside on mobile
                document.addEventListener('click', (e) => {
                    const sidebar = document.getElementById('sidebar');
                    const overlay = document.getElementById('sidebar-overlay');
                    const hamburger = document.querySelector('.hamburger-btn');
                    if (window.innerWidth <= 768 && sidebar && sidebar.classList.contains('open')) {
                        if (!sidebar.contains(e.target) && (hamburger && !hamburger.contains(e.target))) {
                            this.toggleSidebar();
                        }
                    }
                });

                this.setupTableNavigation();

                // Initialize Dashboard Data
                this.loadDashboardData();
            },

            autoFitColumns() {
                const table = document.getElementById('data-table');
                if (!table) return;

                this.syncHeadersFromDOM();
                this.captureTableData();

                const flatCols = this.getFlatColumns();
                const widths = new Array(flatCols.length).fill(0);
                const span = document.createElement('span');
                span.style.visibility = 'hidden';
                span.style.position = 'absolute';
                span.style.whiteSpace = 'pre';
                span.style.font = "bold 0.85rem 'Source Sans 3', sans-serif";
                document.body.appendChild(span);

                // Measure headers
                const ths = table.querySelectorAll('th[data-h-idx]');
                ths.forEach(th => {
                    const hIdx = parseInt(th.dataset.hIdx);
                    const subIdx = th.dataset.subIdx !== undefined ? parseInt(th.dataset.subIdx) : null;
                    const fIdx = this.getFlatColumnIndex(hIdx, subIdx);
                    span.innerText = th.innerText;
                    widths[fIdx] = Math.max(widths[fIdx], span.offsetWidth + 30);
                });

                // Measure body data
                span.style.fontWeight = "normal";
                this.state.tableData.forEach(row => {
                    flatCols.forEach((_, i) => {
                        span.innerText = row['col_' + i] || '';
                        widths[i] = Math.max(widths[i], span.offsetWidth + 25);
                    });
                });

                document.body.removeChild(span);

                // Apply to customHeaders
                let flatIdx = 0;
                this.state.customHeaders.forEach(h => {
                    if (h.type === 'normal') {
                        h.width = widths[flatIdx] + 'px';
                        flatIdx++;
                    } else {
                        if (!h.subWidths) h.subWidths = [];
                        h.subColumns.forEach((sub, j) => {
                            h.subWidths[j] = widths[flatIdx] + 'px';
                            flatIdx++;
                        });
                    }
                });

                this.renderStep2();
                this.showToast("Columns auto-fitted to content");
            },

            setupTableNavigation() {
                const table = document.getElementById('data-table');
                if (!table) return;

                // Focus expansion
                table.addEventListener('focusin', (e) => {
                    if (e.target.tagName === 'INPUT') this.autoFitInput(e.target);
                });
                table.addEventListener('focusout', (e) => {
                    if (e.target.tagName === 'INPUT') {
                        e.target.style.width = '100%';
                        e.target.style.position = 'static';
                    }
                });
                table.addEventListener('input', (e) => {
                    if (e.target.tagName === 'INPUT') this.autoFitInput(e.target);
                });

                // Excel-like Paste Handling
                table.addEventListener('paste', (e) => {
                    const input = e.target;
                    if (input.tagName !== 'INPUT') return;

                    const clipboardData = e.clipboardData || window.clipboardData;
                    const pastedData = clipboardData.getData('text');

                    // If it contains tabs or newlines, it's likely from Excel/Sheet
                    if (pastedData.includes('\t') || pastedData.includes('\n')) {
                        e.preventDefault();
                        const rows = pastedData.split(/\r?\n/).filter(row => row.length > 0 || row.includes('\t'));

                        const startTd = input.parentElement;
                        const startTr = startTd.parentElement;
                        const startColIdx = Array.from(startTr.children).indexOf(startTd);
                        const startRowIdx = Array.from(document.querySelectorAll('#table-body tr')).indexOf(startTr);

                        rows.forEach((rowStr, rOffset) => {
                            const cols = rowStr.split('\t');
                            let targetRowIdx = startRowIdx + rOffset;

                            // Check if we need more rows
                            const currentRows = document.querySelectorAll('#table-body tr');
                            if (targetRowIdx >= currentRows.length) {
                                this.addRow();
                            }

                            const targetRow = document.querySelectorAll('#table-body tr')[targetRowIdx];
                            cols.forEach((cellVal, cOffset) => {
                                const targetColIdx = startColIdx + cOffset;
                                const targetTd = targetRow.children[targetColIdx];
                                const targetInput = targetTd ? targetTd.querySelector('input') : null;
                                if (targetInput) {
                                    targetInput.value = cellVal.trim();
                                    this.autoFitInput(targetInput);
                                }
                            });
                        });
                        this.showToast(`Pasted ${rows.length} rows from Excel`);
                    }
                });

                table.addEventListener('keydown', (e) => {
                    const input = e.target;
                    if (input.tagName !== 'INPUT') return;

                    const td = input.parentElement;
                    const tr = td.parentElement;
                    const colIdx = Array.from(tr.children).indexOf(td);
                    const rows = Array.from(document.querySelectorAll('#table-body tr'));
                    const rowIdx = rows.indexOf(tr);

                    if (e.key === 'ArrowDown') {
                        if (rowIdx < rows.length - 1) {
                            const nextRow = rows[rowIdx + 1];
                            const nextInput = nextRow.children[colIdx]?.querySelector('input');
                            if (nextInput) {
                                nextInput.focus();
                                e.preventDefault();
                            }
                        }
                    } else if (e.key === 'ArrowUp') {
                        if (rowIdx > 0) {
                            const prevRow = rows[rowIdx - 1];
                            const prevInput = prevRow.children[colIdx]?.querySelector('input');
                            if (prevInput) {
                                prevInput.focus();
                                e.preventDefault();
                            }
                        }
                    } else if (e.key === 'ArrowRight') {
                        // Move to next cell if at the end of input
                        if (input.selectionStart === input.value.length) {
                            const nextTd = td.nextElementSibling;
                            const nextInput = nextTd?.querySelector('input');
                            if (nextInput) {
                                nextInput.focus();
                                nextInput.setSelectionRange(0, 0);
                                e.preventDefault();
                            } else if (rowIdx < rows.length - 1) {
                                // Move to first input of next row
                                const nextRow = rows[rowIdx + 1];
                                const firstInput = nextRow.querySelector('input');
                                if (firstInput) {
                                    firstInput.focus();
                                    firstInput.setSelectionRange(0, 0);
                                    e.preventDefault();
                                }
                            }
                        }
                    } else if (e.key === 'ArrowLeft') {
                        // Move to previous cell if at the beginning of input
                        if (input.selectionStart === 0) {
                            const prevTd = td.previousElementSibling;
                            const prevInput = prevTd?.querySelector('input');
                            if (prevInput) {
                                prevInput.focus();
                                prevInput.setSelectionRange(prevInput.value.length, prevInput.value.length);
                                e.preventDefault();
                            } else if (rowIdx > 0) {
                                // Move to last input of previous row
                                const prevRow = rows[rowIdx - 1];
                                const inputsInPrevRow = prevRow.querySelectorAll('input');
                                const lastInput = inputsInPrevRow[inputsInPrevRow.length - 1];
                                if (lastInput) {
                                    lastInput.focus();
                                    lastInput.setSelectionRange(lastInput.value.length, lastInput.value.length);
                                    e.preventDefault();
                                }
                            }
                        }
                    } else if (e.key === 'Enter') {
                        // Enter also moves down
                        if (rowIdx < rows.length - 1) {
                            const nextRow = rows[rowIdx + 1];
                            const nextInput = nextRow.children[colIdx]?.querySelector('input');
                            if (nextInput) {
                                nextInput.focus();
                                e.preventDefault();
                            }
                        }
                    }
                });
            },

            async fetchDriveClients(dept) {
                if (!dept) return [];
                // Return cached if available
                if (this.driveClients[dept]) return this.driveClients[dept];

                try {
                    const result = await this.callApi({
                        action: 'getClients',
                        dept: dept
                    });
                    this.driveClients[dept] = result.clients || [];
                    return this.driveClients[dept];
                } catch (err) {
                    console.error('Failed to fetch clients from Drive:', err);
                    return [];
                }
            },

            renderDeptCards() {
                const grid = document.getElementById('dept-grid');
                const depts = Object.keys(CONFIG.departments);

                const deptMeta = {
                    PT: {
                        color: "#2563eb",
                        bgColor: "#eff6ff",
                        icon: "fas fa-fill-drip",
                        label: "PT SERVICE"
                    },
                    HT: {
                        color: "#10b981",
                        bgColor: "#ecfdf5",
                        icon: "fas fa-shield-alt",
                        label: "HT SERVICE"
                    },
                    MPT: {
                        color: "#6366f1",
                        bgColor: "#eef2ff",
                        icon: "fas fa-magnet",
                        label: "MPT SERVICE"
                    },
                    PMI: {
                        color: "#06b6d4",
                        bgColor: "#ecfeff",
                        icon: "fas fa-atom",
                        label: "PMI SERVICE"
                    },
                    UTG: {
                        color: "#ec4899",
                        bgColor: "#fdf2f8",
                        icon: "fas fa-wave-square",
                        label: "UTG SERVICE"
                    },
                    UT: {
                        color: "#f59e0b",
                        bgColor: "#fffbeb",
                        icon: "fas fa-wave-square",
                        label: "UT SERVICE"
                    }
                };

                grid.innerHTML = depts.map(id => {
                    const d = CONFIG.departments[id];
                    const meta = deptMeta[id] || { color: "#64748b", bgColor: "#f8fafc", icon: "fas fa-file-alt", label: `${id} SERVICE` };
                    return `
                        <div class="dept-card" id="card-${id}" onclick="app.selectDept('${id}')" style="border-left: 5px solid ${meta.color};">
                            <div class="dept-icon-premium" style="background-color: ${meta.bgColor}; color: ${meta.color};">
                                <i class="${meta.icon}"></i>
                            </div>
                            <div class="dept-info">
                                <span class="service-label">${meta.label}</span>
                                <h3>${d.title}</h3>
                                <span class="form-no">${d.formNo}</span>
                            </div>
                        </div>
                    `;
                }).join('');
            },

            async selectDept(id) {
                this.state.dept = id;
                const config = CONFIG.departments[id];

                // Update UI
                document.querySelectorAll('.dept-card').forEach(c => c.classList.remove('active'));
                document.getElementById(`card-${id}`).classList.add('active');

                document.getElementById('setup-title').innerText = `New ${id} Report`;
                document.getElementById('setup-section').style.display = 'block';
                document.getElementById('dept-grid').style.display = 'none';

                const dbTitle = document.querySelector('.dashboard-title');
                if (dbTitle) dbTitle.style.display = 'none';

                // Fetch and Show Recent Clients
                const clientsList = document.getElementById('recent-clients-list');
                const recentSection = document.getElementById('recent-clients-section');
                clientsList.innerHTML = '<span style="font-size:0.8rem; color:#999;">Loading...</span>';
                recentSection.style.display = 'block';

                const clients = await this.fetchDriveClients(id);
                if (clients && clients.length) {
                    clientsList.innerHTML = clients.slice(0, 5).map(c => `
                        <div class="autocomplete-item" style="padding:4px 10px; border-radius:15px; background:var(--bg-light); border:1px solid #ddd; font-size:0.8rem;" onclick="app.selectClient('${c.replace(/'/g, "\\'")}', 'home-client', 'client-autocomplete')">${c}</div>
                    `).join('');
                } else {
                    clientsList.innerHTML = `
                        <div style="display: flex; flex-direction: column; align-items: center; gap: 10px; width: 100%;">
                            <span style="font-size:0.8rem; color:#999;">No existing clients found in Drive</span>
                            <button class="btn" style="width: auto; padding: 4px 12px; font-size: 0.7rem; background: #eee;" onclick="app.selectDept('${id}')">Retry Fetch</button>
                        </div>
                    `;
                }
            },

            closeSetup() {
                document.getElementById('setup-section').style.display = 'none';
                document.getElementById('dept-grid').style.display = 'grid';
                const dbTitle = document.querySelector('.dashboard-title');
                if (dbTitle) dbTitle.style.display = 'block';
                document.querySelectorAll('.dept-card').forEach(c => c.classList.remove('active'));
            },

            closeCreateModal() {
                this.closeSetup();
            },

            setupAutocomplete() {
                const setup = (inputId, dropdownId) => {
                    const input = document.getElementById(inputId);
                    const dropdown = document.getElementById(dropdownId);
                    if (!input || !dropdown) return;
                    let debounceTimer = null;

                    const showDropdown = async (val) => {
                        const dept = this.state.dept;
                        const clients = await this.fetchDriveClients(dept);

                        let matches = clients;
                        if (val && val.length > 0) {
                            matches = clients.filter(c => c.toLowerCase().includes(val.toLowerCase()));
                        }

                        if (matches.length) {
                            dropdown.innerHTML = matches.map(m => `<div class="autocomplete-item" onclick="app.selectClient('${m.replace(/'/g, "\\'")}', '${inputId}', '${dropdownId}')">${m}</div>`).join('');
                            dropdown.style.display = 'block';
                        } else {
                            dropdown.style.display = 'none';
                        }
                    };

                    input.addEventListener('focus', () => showDropdown(input.value));
                    input.addEventListener('input', (e) => {
                        clearTimeout(debounceTimer);
                        debounceTimer = setTimeout(() => showDropdown(e.target.value), 200);
                    });

                    document.addEventListener('click', (e) => {
                        if (e.target !== input) dropdown.style.display = 'none';
                    });
                };

                setup('home-client', 'client-autocomplete');
                setup('load-client', 'load-client-autocomplete');
            },

            selectClient(name, inputId, dropdownId) {
                document.getElementById(inputId).value = name;
                document.getElementById(dropdownId).style.display = 'none';
            },

            initHeaders() {
                if (this.state.customHeaders && this.state.customHeaders.length > 0 && typeof this.state.customHeaders[0] === 'object') return;

                const config = CONFIG.departments[this.state.dept];
                if (config.customHeaders) {
                    this.state.customHeaders = JSON.parse(JSON.stringify(config.customHeaders));
                } else {
                    this.state.customHeaders = config.columns.map(c => ({ text: c, type: "normal", width: "auto" }));
                }

                if (this.state.tableData && this.state.tableData.length > 0) {
                    const firstRow = this.state.tableData[0];
                    if (!firstRow.hasOwnProperty('col_0')) {
                        const flatCols = this.getFlatColumns();
                        this.state.tableData = this.state.tableData.map(row => {
                            const newRow = {};
                            flatCols.forEach((c, idx) => { newRow['col_' + idx] = row[c] || ''; });
                            return newRow;
                        });
                    }
                }
            },

            getFlatColumns() {
                const cols = [];
                if (!this.state.customHeaders) return cols;
                this.state.customHeaders.forEach(h => {
                    if (h.type === 'normal') cols.push(h.text);
                    else if (h.subColumns) h.subColumns.forEach(sub => cols.push(sub));
                });
                return cols;
            },

            isSnCol(colName) {
                if (!colName) return false;
                const norm = String(colName).trim().toUpperCase();
                return norm === 'S/N' || norm === 'S.NO' || norm === 'SR.NO' || norm === 'SL NO' || norm === 'SL.NO' || norm === 'NO' || norm === 'NO.';
            },

            hasRowData(row) {
                if (!row) return false;
                const flatCols = this.getFlatColumns();
                let hasNonSnData = false;
                let hasAnyData = false;
                flatCols.forEach((colName, idx) => {
                    const val = row['col_' + idx];
                    if (val !== undefined && val !== null && String(val).trim() !== '') {
                        hasAnyData = true;
                        if (!this.isSnCol(colName)) {
                            hasNonSnData = true;
                        }
                    }
                });
                return flatCols.length > 1 ? hasNonSnData : hasAnyData;
            },

            getFlatColumnIndex(hIdx, subIdx) {
                let flat = 0;
                for (let i = 0; i < hIdx; i++) {
                    flat += this.state.customHeaders[i].type === 'normal' ? 1 : this.state.customHeaders[i].subColumns.length;
                }
                if (subIdx !== null) flat += subIdx;
                return flat;
            },

            syncHeadersFromDOM() {
                const ths = document.querySelectorAll('#table-head th[data-h-idx]');
                ths.forEach(th => {
                    const hIdx = parseInt(th.dataset.hIdx);
                    const subIdx = th.dataset.subIdx !== undefined ? parseInt(th.dataset.subIdx) : null;
                    if (subIdx !== null) this.state.customHeaders[hIdx].subColumns[subIdx] = th.innerText;
                    else this.state.customHeaders[hIdx].text = th.innerText;
                });
            },

            startSelection(e, td) {
                if (this.isClientRole() || e.button !== 0) return;
                this.selection.isSelecting = true;
                this.selection.cells = [td];
                this.clearSelectionVisuals();
                td.style.border = '2px solid #22c55e';
            },

            updateSelection(e, td) {
                if (!this.selection.isSelecting || this.isClientRole()) return;
                const startTd = this.selection.cells[0];
                if (!startTd || startTd.parentElement !== td.parentElement) return; 
                
                const tr = td.parentElement;
                const allTds = Array.from(tr.querySelectorAll('td[data-idx]'));
                const startIdx = allTds.indexOf(startTd);
                const currentIdx = allTds.indexOf(td);
                
                if (startIdx === -1 || currentIdx === -1) return;
                
                const minIdx = Math.min(startIdx, currentIdx);
                const maxIdx = Math.max(startIdx, currentIdx);
                
                this.clearSelectionVisuals();
                this.selection.cells = allTds.slice(minIdx, maxIdx + 1).filter(c => c.style.display !== 'none');
                
                this.selection.cells.forEach(c => {
                    c.style.border = '2px solid #22c55e';
                    c.style.background = '#f0fdf4';
                });
            },

            endSelection(e, td) {
                if (this.isClientRole()) return;
                this.selection.isSelecting = false;
            },

            clearSelectionVisuals() {
                document.querySelectorAll('#table-body td').forEach(c => {
                    c.style.border = '1px solid var(--border-color)';
                    c.style.background = 'transparent';
                });
            },

            mergeSelectedCells() {
                if (this.isClientRole() || this.selection.cells.length < 2) return;
                
                const cellsToMerge = this.selection.cells;
                const firstCell = cellsToMerge[0];
                
                let totalColspan = 0;
                cellsToMerge.forEach(c => {
                    totalColspan += parseInt(c.getAttribute('colspan') || 1);
                });
                
                firstCell.setAttribute('colspan', totalColspan);
                firstCell.style.border = '1px solid var(--border-color)';
                firstCell.style.background = 'transparent';
                
                for (let i = 1; i < cellsToMerge.length; i++) {
                    cellsToMerge[i].style.display = 'none';
                    cellsToMerge[i].removeAttribute('colspan');
                }
                
                this.selection.cells = [];
                this.triggerAutoSave();
            },

            captureTableData() {
                const rows = document.querySelectorAll('#table-body tr');
                this.state.tableData = Array.from(rows).map(tr => {
                    const rowData = { _colspans: {}, _hidden: {} };
                    tr.querySelectorAll('td[data-idx]').forEach(td => {
                        const idx = td.dataset.idx;
                        const input = td.querySelector('input');
                        if (input) rowData['col_' + idx] = input.value;
                        if (td.hasAttribute('colspan')) rowData._colspans[idx] = parseInt(td.getAttribute('colspan'));
                        if (td.style.display === 'none') rowData._hidden[idx] = true;
                    });
                    return rowData;
                });
            },

            manageColumn(action) {
                if (!this.selectedTh) return;
                this.syncHeadersFromDOM();
                this.captureTableData();

                const hIdx = parseInt(this.selectedTh.dataset.hIdx);
                const subIdx = this.selectedTh.dataset.subIdx !== undefined ? parseInt(this.selectedTh.dataset.subIdx) : null;

                let flatIdx = null;
                if (action === 'addLeft' || action === 'addRight') {
                    if (subIdx !== null) {
                        const insertAt = action === 'addLeft' ? subIdx : subIdx + 1;
                        this.state.customHeaders[hIdx].subColumns.splice(insertAt, 0, "New");
                        flatIdx = this.getFlatColumnIndex(hIdx, insertAt);
                    } else {
                        const insertAt = action === 'addLeft' ? hIdx : hIdx + 1;
                        this.state.customHeaders.splice(insertAt, 0, { text: "New", type: "normal", width: "auto" });
                        flatIdx = this.getFlatColumnIndex(insertAt, 0);
                    }

                    this.state.tableData.forEach(row => {
                        const newRow = {};
                        let colCount = Object.keys(row).length;
                        for (let i = 0; i < flatIdx; i++) newRow['col_' + i] = row['col_' + i];
                        newRow['col_' + flatIdx] = "";
                        for (let i = flatIdx; i < colCount; i++) newRow['col_' + (i + 1)] = row['col_' + i];
                        for (let k in row) delete row[k];
                        Object.assign(row, newRow);
                    });
                } else if (action === 'delete') {
                    if (subIdx !== null) {
                        flatIdx = this.getFlatColumnIndex(hIdx, subIdx);
                        this.state.customHeaders[hIdx].subColumns.splice(subIdx, 1);
                        if (this.state.customHeaders[hIdx].subColumns.length === 0) this.state.customHeaders.splice(hIdx, 1);
                        this.removeDataCol(flatIdx, 1);
                    } else {
                        const numLeaves = this.state.customHeaders[hIdx].type === 'normal' ? 1 : this.state.customHeaders[hIdx].subColumns.length;
                        flatIdx = this.getFlatColumnIndex(hIdx, 0);
                        this.state.customHeaders.splice(hIdx, 1);
                        this.removeDataCol(flatIdx, numLeaves);
                    }
                } else if (action === 'mergeRight') {
                    if (subIdx !== null) return this.showToast("Cannot merge sub-columns.");
                    if (hIdx >= this.state.customHeaders.length - 1) return this.showToast("No column to the right.");

                    const curr = this.state.customHeaders[hIdx];
                    const next = this.state.customHeaders[hIdx + 1];

                    if (curr.type === 'normal') {
                        curr.type = 'group';
                        curr.subColumns = [curr.text];
                    }
                    if (next.type === 'normal') curr.subColumns.push(next.text);
                    else curr.subColumns.push(...next.subColumns);

                    this.state.customHeaders.splice(hIdx + 1, 1);
                }

                this.renderStep2();
                this.triggerAutoSave();
            },

            removeDataCol(flatIdx, count) {
                this.state.tableData.forEach(row => {
                    const newRow = {};
                    let colCount = Object.keys(row).length;
                    for (let i = 0; i < flatIdx; i++) newRow['col_' + i] = row['col_' + i];
                    for (let i = flatIdx + count; i < colCount; i++) newRow['col_' + (i - count)] = row['col_' + i];
                    for (let k in row) delete row[k];
                    Object.assign(row, newRow);
                });
            },

            startReport() {
                const dept = this.state.dept;
                const client = document.getElementById('home-client').value.toUpperCase();
                const dateRaw = document.getElementById('home-date').value;

                if (!client || !dateRaw) {
                    this.showToast("Please fill all fields");
                    return;
                }

                // Format date to DD.MM.YYYY
                const d = new Date(dateRaw);
                const date = `${String(d.getDate()).padStart(2, '0')}.${String(d.getMonth() + 1).padStart(2, '0')}.${d.getFullYear()}`;

                this.state.dept = dept;
                this.state.client = client;
                this.state.date = date;
                this.state.reportNo = null; // New report
                this.state.customTitle = null;
                this.state.customHeaders = null; // Important: reset headers for new dept
                this.state.orientation = 'portrait'; // Reset orientation for new report

                // Initialize reportData with CREATED_DATE
                let previousData = {};
                try {
                    const lastSaved = localStorage.getItem('lastReportData_' + dept);
                    if (lastSaved) {
                        previousData = JSON.parse(lastSaved);
                    }
                } catch (e) {}

                this.state.reportData = {
                    ...previousData,
                    CLIENT: this.state.client,
                    DATE: date,
                    CREATED_DATE: date,
                    REPORT_NO: ''
                };
                this.state.tableData = [];
                this.state.images = [];
                this.state.signatures = {};
                this.state.excelFileName = '';
                this.state.excelHtmlPages = [];
                this.state.manualPageCount = 0;

                this.goToStep(1);
                this.closeCreateModal();
                document.getElementById('home-client').value = ''; // Clear for next time
                setTimeout(() => {
                    this.executeAutoSave();
                }, 500);
            },

            toggleOrientation(val) {
                this.state.orientation = val;
                this.renderPreview();
                this.showToast(`Switched to ${val} orientation`);
            },

            goToStep(step) {
                this.state.currentStep = step;
                document.body.classList.add('wizard-mode-active');

                // Hide all screens
                document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
                document.getElementById('screen-home').classList.remove('active');
                document.getElementById('wizard-container').style.display = 'block';

                // Step logic
                if (step === 1) {
                    this.renderStep1();
                } else if (step === 2) {
                    this.renderStep2();
                } else if (step === 3) {
                    this.renderStep3();
                } else if (step === 4) {
                    this.renderStep4();
                } else if (step === 5) {
                    this.renderPreview();
                    setTimeout(() => {
                        const selectEl = document.getElementById('preview-orientation');
                        if (selectEl) selectEl.value = this.state.orientation || 'portrait';
                    }, 50);
                }

                // Update UI
                document.querySelectorAll('.progress-step').forEach((ps, idx) => {
                    if (idx + 1 < step) ps.classList.add('completed');
                    else ps.classList.remove('completed');

                    if (idx + 1 === step) ps.classList.add('active');
                    else ps.classList.remove('active');
                });

                const labels = ["REPORT DETAILS", "DATA TABLE", "IMAGES", "SIGNATURES", "PREVIEW"];
                document.getElementById('step-label').innerText = `STEP ${step}: ${labels[step - 1] || 'PREVIEW'}`;

                const currentScreen = document.getElementById(`screen-step-${step}`) || document.getElementById('screen-preview');
                if (currentScreen) currentScreen.classList.add('active');

                document.getElementById('wizard-nav').style.display = step === 5 ? 'none' : 'flex';

                // Update top-bar and sidebar active state
                document.getElementById('screen-title').innerText = `Report Wizard - ${labels[step - 1] || 'PREVIEW'}`;
                const searchBar = document.querySelector('.top-bar-search');
                if (searchBar) searchBar.style.display = 'none';

                document.querySelectorAll('.sidebar .nav-item').forEach(item => item.classList.remove('active'));
                const navCreate = document.getElementById('nav-create');
                if (navCreate) navCreate.classList.add('active');

                window.scrollTo(0, 0);
            },

            nextStep() {
                if (this.state.currentStep < 5) {
                    this.captureData();
                    this.goToStep(this.state.currentStep + 1);
                    this.executeAutoSave();
                }
            },

            prevStep() {
                if (this.state.currentStep > 1) {
                    this.captureData();
                    this.goToStep(this.state.currentStep - 1);
                    this.executeAutoSave();
                } else {
                    this.showDashboard();
                    this.closeSetup();
                }
            },

            captureData() {
                const step = this.state.currentStep;
                if (step === 1) {
                    const inputs = document.querySelectorAll('#dept-fields-container input, #dept-fields-container textarea, #dept-fields-container select');
                    inputs.forEach(i => this.state.reportData[i.id] = i.value);
                    const titleEl = document.querySelector('#dept-fields-container .section-title');
                    if (titleEl) this.state.customTitle = titleEl.innerText;
                    
                    localStorage.setItem('lastReportData_' + this.state.dept, JSON.stringify(this.state.reportData));
                } else if (step === 2) {
                    this.captureTableData();
                    this.syncHeadersFromDOM();
                }
            },

            renderStep1() {
                const config = CONFIG.departments[this.state.dept];
                const container = document.getElementById('dept-fields-container');
                const isDisabled = this.isClientRole() ? 'disabled' : '';

                let html = `
            <div class="report-section">
                <div class="section-title" contenteditable="${!this.isClientRole()}" style="border-bottom: 2px dashed var(--secondary-gold); padding-bottom: 4px; min-width: 200px;" title="Click to edit">${this.state.customTitle || config.title}</div>
                <div style="float: right; text-align: right; font-size: 0.8rem; margin-bottom: 10px;">
                    FORM NO: <span style="font-weight: bold; color: var(--primary-navy);">${config.formNo}</span><br>
                    REPORT NO: <input type="text" id="REPORT_NO" value="${this.state.reportData.REPORT_NO || ''}" oninput="app.triggerAutoSave()" style="width: 150px; padding: 4px; margin-top: 5px;" ${isDisabled}><br>
                    MSE/REF/NO: <input type="text" id="REF_NO" value="${this.state.reportData.REF_NO || ''}" oninput="app.triggerAutoSave()" style="width: 150px; padding: 4px; margin-top: 5px;" ${isDisabled}><br>
                    DATE: <input type="text" id="CREATED_DATE" value="${this.state.reportData.CREATED_DATE || this.state.date}" oninput="app.triggerAutoSave()" style="width: 150px; padding: 4px; margin-top: 5px;" ${isDisabled}>
                </div>
                <div style="clear: both;"></div>
                <div class="field-grid">
        `;

                config.fields.forEach(f => {
                    const id = f.replace(/[^A-Z0-9]/g, '_');
                    let val = this.state.reportData[id] || '';
                    if (f === 'CLIENT' || f === 'CLIENT & ADDRESS') {
                        if (!val) val = this.state.client;
                    }
                    if (this.state.dept === 'PMI') {
                        if (f === 'ITEM TESTED' && !val) val = 'REFER ATTACHED SHEET';
                        if (f === 'SOURCE TYPE' && !val) val = 'X-RAY TUBE';
                    }
                    if (this.state.dept === 'UT') {
                        if (f === 'METHOD OF TESTING' && !val) val = 'Pulse Echo , A - Scan Contact Method';
                        if (f === 'SEARCH UNIT CABLE USED (TYPE & LENGTH)' && !val) val = 'Lemo to Mini Lemo & 2 Mtr';
                        if (f === 'UT WAS CARRIED OUT ON' && !val) val = 'COMPLETE JOINT PENETRATION';
                    }
                    html += `
                <div class="input-group">
                    <label>${f}</label>
                    <input type="text" id="${id}" value="${val}" oninput="app.triggerAutoSave()" ${isDisabled}>
                </div>
            `;
                });

                config.textareas.forEach(f => {
                    const id = f.replace(/[^A-Z0-9]/g, '_');
                    const val = this.state.reportData[id] || '';
                    html += `
                <div class="input-group field-textarea">
                    <label>${f}</label>
                    <textarea id="${id}" oninput="app.triggerAutoSave()" ${isDisabled}>${val}</textarea>
                </div>
            `;
                });

                if (this.state.dept === 'UT') {
                    html += `
                <div class="field-textarea" style="margin-top: 20px; overflow-x: auto; grid-column: 1 / -1;">
                    <h3 style="color: var(--primary-navy); margin-bottom: 10px; font-family: 'Barlow Condensed', sans-serif;">PROBES USED & SENSITIVITY</h3>
                    <table style="width: 100%; border-collapse: collapse; min-width: 800px; text-align: center; font-size: 0.85rem;">
                        <thead>
                            <tr style="background: #f1f5f9; color: var(--primary-navy);">
                                <th colspan="5" style="border: 1px solid var(--border-color); padding: 8px; color: var(--primary-navy);">PROBES USED</th>
                                <th colspan="3" style="border: 1px solid var(--border-color); padding: 8px; color: var(--primary-navy);">SENSITIVITY (dB)</th>
                                <th rowspan="2" style="border: 1px solid var(--border-color); padding: 8px; vertical-align: middle; color: var(--primary-navy);">TEST RANGE (mm)</th>
                            </tr>
                            <tr style="background: #e2e8f0; color: var(--primary-navy);">
                                <th style="border: 1px solid var(--border-color); padding: 6px; font-size: 0.8rem;">SIZE</th>
                                <th style="border: 1px solid var(--border-color); padding: 6px; font-size: 0.8rem;">ANGLE</th>
                                <th style="border: 1px solid var(--border-color); padding: 6px; font-size: 0.8rem;">FREQ</th>
                                <th style="border: 1px solid var(--border-color); padding: 6px; font-size: 0.8rem;">TYPE</th>
                                <th style="border: 1px solid var(--border-color); padding: 6px; font-size: 0.8rem;">SERIAL NO.</th>
                                <th style="border: 1px solid var(--border-color); padding: 6px; font-size: 0.8rem;">PRIMARY*</th>
                                <th style="border: 1px solid var(--border-color); padding: 6px; font-size: 0.8rem;">SCAN</th>
                                <th style="border: 1px solid var(--border-color); padding: 6px; font-size: 0.8rem;">FINAL</th>
                            </tr>
                        </thead>
                        <tbody>
                    `;
                    for (let rowNum = 1; rowNum <= 3; rowNum++) {
                        html += `
                            <tr>
                                <td style="border: 1px solid var(--border-color); padding: 0;"><input type="text" id="PROBE_SIZE_${rowNum}" value="${this.state.reportData['PROBE_SIZE_' + rowNum] || ''}" oninput="app.triggerAutoSave()" style="width:100%; border:none; padding:8px; text-align:center;" ${isDisabled}></td>
                                <td style="border: 1px solid var(--border-color); padding: 0;"><input type="text" id="PROBE_ANGLE_${rowNum}" value="${this.state.reportData['PROBE_ANGLE_' + rowNum] || ''}" oninput="app.triggerAutoSave()" style="width:100%; border:none; padding:8px; text-align:center;" ${isDisabled}></td>
                                <td style="border: 1px solid var(--border-color); padding: 0;"><input type="text" id="PROBE_FREQ_${rowNum}" value="${this.state.reportData['PROBE_FREQ_' + rowNum] || ''}" oninput="app.triggerAutoSave()" style="width:100%; border:none; padding:8px; text-align:center;" ${isDisabled}></td>
                                <td style="border: 1px solid var(--border-color); padding: 0;"><input type="text" id="PROBE_TYPE_${rowNum}" value="${this.state.reportData['PROBE_TYPE_' + rowNum] || ''}" oninput="app.triggerAutoSave()" style="width:100%; border:none; padding:8px; text-align:center;" ${isDisabled}></td>
                                <td style="border: 1px solid var(--border-color); padding: 0;"><input type="text" id="PROBE_SERIAL_${rowNum}" value="${this.state.reportData['PROBE_SERIAL_' + rowNum] || ''}" oninput="app.triggerAutoSave()" style="width:100%; border:none; padding:8px; text-align:center;" ${isDisabled}></td>
                                <td style="border: 1px solid var(--border-color); padding: 0;"><input type="text" id="PROBE_PRIMARY_${rowNum}" value="${this.state.reportData['PROBE_PRIMARY_' + rowNum] || ''}" oninput="app.triggerAutoSave()" style="width:100%; border:none; padding:8px; text-align:center;" ${isDisabled}></td>
                                <td style="border: 1px solid var(--border-color); padding: 0;"><input type="text" id="PROBE_SCAN_${rowNum}" value="${this.state.reportData['PROBE_SCAN_' + rowNum] || ''}" oninput="app.triggerAutoSave()" style="width:100%; border:none; padding:8px; text-align:center;" ${isDisabled}></td>
                                <td style="border: 1px solid var(--border-color); padding: 0;"><input type="text" id="PROBE_FINAL_${rowNum}" value="${this.state.reportData['PROBE_FINAL_' + rowNum] || ''}" oninput="app.triggerAutoSave()" style="width:100%; border:none; padding:8px; text-align:center;" ${isDisabled}></td>
                                <td style="border: 1px solid var(--border-color); padding: 0;"><input type="text" id="PROBE_RANGE_${rowNum}" value="${this.state.reportData['PROBE_RANGE_' + rowNum] || ''}" oninput="app.triggerAutoSave()" style="width:100%; border:none; padding:8px; text-align:center;" ${isDisabled}></td>
                            </tr>
                        `;
                    }
                    html += `
                        </tbody>
                    </table>
                </div>
                    `;
                }

                // CLIENT EMAIL ID input group (always last element in Step 1)
                html += `
                <div class="input-group">
                    <label>CLIENT EMAIL ID</label>
                    <input type="text" id="CLIENT_EMAIL_ID" value="${this.state.reportData.CLIENT_EMAIL_ID || ''}" oninput="app.triggerAutoSave()" placeholder="email@client.com (not shown on final report)" ${isDisabled}>
                </div>
                `;

                html += `</div></div>`;
                container.innerHTML = html;
            },

            renderStep2() {
                this.initHeaders();
                const head = document.getElementById('table-head');
                const body = document.getElementById('table-body');
                const step2TableContainer = document.getElementById('step2-table-container') || document.querySelector('#screen-step-2 .table-container');
                const dataTable = document.getElementById('data-table');
                let imgPreview = document.getElementById('data-image-preview');

                // Hide table controls for clients
                const controls = document.querySelector('.table-controls');
                if (controls) {
                    controls.style.display = this.isClientRole() ? 'none' : 'flex';
                }

                // Render table headers
                const hasGroup = this.state.customHeaders && this.state.customHeaders.some(h => h.type === 'group');
                let tr1 = `<tr>`;
                let tr2 = hasGroup ? `<tr>` : '';

                if (this.state.customHeaders) {
                    this.state.customHeaders.forEach((h, i) => {
                        const widthStyle = h.width ? `width: ${h.width}; min-width: ${h.width}; max-width: ${h.width};` : '';
                        if (h.type === 'normal') {
                            tr1 += `<th ${hasGroup ? 'rowspan="2"' : ''} style="position: relative; ${widthStyle}" contenteditable="${!this.isClientRole()}" data-h-idx="${i}" title="Right-click for options">${h.text}<div class="resizer" onmousedown="app.initResize(event, ${i})"></div></th>`;
                        } else {
                            tr1 += `<th colspan="${h.subColumns.length}" style="text-align: center; position: relative;" contenteditable="${!this.isClientRole()}" data-h-idx="${i}" title="Right-click for options">${h.text}</th>`;
                            h.subColumns.forEach((sub, j) => {
                                const subWidth = h.subWidths && h.subWidths[j] ? `width: ${h.subWidths[j]}; min-width: ${h.subWidths[j]}; max-width: ${h.subWidths[j]};` : '';
                                tr2 += `<th style="background: #e2e8f0; color: var(--primary-navy); border: 1px solid var(--border-color); position: relative; ${subWidth}" contenteditable="${!this.isClientRole()}" data-h-idx="${i}" data-sub-idx="${j}" title="Right-click for options">${sub}<div class="resizer" onmousedown="app.initResize(event, ${i}, ${j})"></div></th>`;
                            });
                        }
                    });
                }

                if (!this.isClientRole()) {
                    tr1 += `<th ${hasGroup ? 'rowspan="2"' : ''} class="no-print" style="width: 60px;">ACTION</th>`;
                }
                tr1 += `</tr>`;
                if (hasGroup) tr2 += `</tr>`;

                if (head) head.innerHTML = tr1 + tr2;

                // Sync excel banner
                const excelInfo = document.getElementById('excel-info');
                const hasUploadedPages = Boolean(this.state.excelHtmlPages && this.state.excelHtmlPages.length > 0);
                if (excelInfo) {
                    if (hasUploadedPages && this.state.excelFileName) {
                        excelInfo.style.display = 'block';
                        const nameDisp = document.getElementById('excel-name-display');
                        const pagesDisp = document.getElementById('excel-pages-display');
                        if (nameDisp) nameDisp.innerText = this.state.excelFileName;
                        if (pagesDisp) pagesDisp.innerText = this.state.excelHtmlPages.length;
                    } else {
                        excelInfo.style.display = 'none';
                    }
                }

                if (hasUploadedPages) {
                    if (dataTable) dataTable.style.display = 'none';
                    if (step2TableContainer) step2TableContainer.style.display = 'none';

                    if (!imgPreview) {
                        imgPreview = document.createElement('div');
                        imgPreview.id = 'data-image-preview';
                        const screen2Section = document.querySelector('#screen-step-2 .report-section');
                        if (screen2Section) {
                            screen2Section.insertBefore(imgPreview, step2TableContainer);
                        } else {
                            document.body.appendChild(imgPreview);
                        }
                    }
                    imgPreview.style.display = 'block';
                    imgPreview.innerHTML = `
                        <div style="border: 2px solid var(--secondary-gold); background: #ffffff; border-radius: 8px; padding: 16px; box-shadow: var(--shadow);">
                            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px; border-bottom: 1.5px solid var(--border-color); padding-bottom: 10px; flex-wrap: wrap; gap: 10px;">
                                <div style="display: flex; align-items: center; gap: 10px;">
                                    <span style="background: var(--primary-navy); color: #fff; padding: 4px 10px; border-radius: 4px; font-weight: bold; font-size: 0.85rem;">
                                        <i class="fas fa-file-invoice"></i> UPLOADED DATA PREVIEW
                                    </span>
                                    <span style="color: var(--text-dark); font-weight: 600; font-size: 0.9rem;">
                                        ${this.state.excelFileName || 'Document'} (${this.state.excelHtmlPages.length} ${this.state.excelHtmlPages.length === 1 ? 'Page' : 'Pages'})
                                    </span>
                                </div>
                                <div style="display: flex; gap: 10px; align-items: center;">
                                    <button class="btn btn-primary" style="width: auto; padding: 6px 14px; font-size: 0.8rem;" onclick="document.getElementById('excel-upload').click()">
                                        <i class="fas fa-upload"></i> Upload / Replace
                                    </button>
                                    <button class="btn" style="width: auto; padding: 6px 14px; font-size: 0.8rem; background: var(--accent-red); color: #fff; font-weight: bold; border-radius: 4px; cursor: pointer;" onclick="app.clearExcel()">
                                        <i class="fas fa-trash-alt"></i> Clear Data
                                    </button>
                                </div>
                            </div>
                            <div style="max-height: 650px; overflow-y: auto; padding: 12px; display: flex; flex-direction: column; gap: 16px; background: #f8fafc; border: 1px solid var(--border-color); border-radius: 6px;">
                                ${this.state.excelHtmlPages.map((pageHtml, idx) => `
                                    <div style="position: relative; border: 1px solid #cbd5e1; border-radius: 6px; padding: 10px; background: #ffffff; box-shadow: 0 2px 6px rgba(0,0,0,0.06);">
                                        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px; padding: 4px 10px; background: #0f172a; color: white; border-radius: 4px;">
                                            <span style="font-size: 0.8rem; font-weight: bold; letter-spacing: 0.5px;">PAGE ${idx + 1} OF ${this.state.excelHtmlPages.length}</span>
                                            <button class="btn" style="background: #ef4444; color: white; border: none; border-radius: 3px; font-size: 0.75rem; padding: 2px 8px; cursor: pointer;" onclick="app.removeExcelPage(${idx})" title="Remove this page">
                                                <i class="fas fa-times"></i> Remove
                                            </button>
                                        </div>
                                        <div style="overflow-x: auto; max-width: 100%; border: 1px solid #e2e8f0; border-radius: 4px; padding: 4px; background: #fff;">
                                            ${pageHtml}
                                        </div>
                                    </div>
                                `).join('')}
                            </div>
                        </div>
                    `;
                } else {
                    // Manual table mode: show table, hide preview
                    if (imgPreview) {
                        imgPreview.innerHTML = '';
                        imgPreview.style.display = 'none';
                    }
                    if (step2TableContainer) step2TableContainer.style.display = 'block';
                    if (dataTable) dataTable.style.display = 'table';

                    if (body) {
                        if (!this.state.tableData || this.state.tableData.length === 0) {
                            body.innerHTML = '';
                            for (let i = 0; i < 5; i++) this.addRow();
                        } else {
                            body.innerHTML = '';
                            this.state.tableData.forEach(rowData => this.addRow(rowData));
                        }
                    }
                }
            },

            initResize(e, hIdx, subIdx) {
                e.preventDefault();
                const th = e.target.parentElement;
                const startX = e.pageX;
                const startWidth = th.offsetWidth;

                const moveHandler = (moveEvent) => {
                    const newWidth = startWidth + (moveEvent.pageX - startX);
                    th.style.width = `${newWidth}px`;
                    th.style.minWidth = `${newWidth}px`;
                    th.style.maxWidth = `${newWidth}px`;
                };

                const upHandler = (upEvent) => {
                    document.removeEventListener('mousemove', moveHandler);
                    document.removeEventListener('mouseup', upHandler);
                    e.target.classList.remove('resizing');
                    // Save the new width
                    const finalWidth = `${th.offsetWidth}px`;
                    if (subIdx !== undefined) {
                        if (!this.state.customHeaders[hIdx].subWidths) this.state.customHeaders[hIdx].subWidths = [];
                        this.state.customHeaders[hIdx].subWidths[subIdx] = finalWidth;
                    } else {
                        this.state.customHeaders[hIdx].width = finalWidth;
                    }
                };

                e.target.classList.add('resizing');
                document.addEventListener('mousemove', moveHandler);
                document.addEventListener('mouseup', upHandler);
            },

            addRow(data = {}) {
                if (this.state.excelHtmlPages && this.state.excelHtmlPages.length > 0) {
                    if (confirm("Adding a row will switch back to manual table mode and clear uploaded document pages. Continue?")) {
                        this.clearExcel();
                        return;
                    } else {
                        return;
                    }
                }
                this.initHeaders();
                const body = document.getElementById('table-body');
                if (!body) return;
                const tr = document.createElement('tr');

                const flatCols = this.getFlatColumns();
                const isDisabled = this.isClientRole() ? 'disabled' : '';
                let tds = flatCols.map((c, idx) => {
                    const colspan = data._colspans && data._colspans[idx] ? `colspan="${data._colspans[idx]}"` : '';
                    const display = data._hidden && data._hidden[idx] ? `style="display: none;"` : '';
                    return `<td data-idx="${idx}" ${colspan} ${display} onmousedown="app.startSelection(event, this)" onmouseover="app.updateSelection(event, this)" onmouseup="app.endSelection(event, this)"><input type="text" value="${data['col_' + idx] || ''}" oninput="app.triggerAutoSave()" ${isDisabled}></td>`;
                }).join('');

                if (!this.isClientRole()) {
                    tds += `<td class="no-print" style="text-align: center;"><button class="btn btn-gold" style="padding: 4px 8px; font-size: 12px; width: auto; background: var(--accent-red);" onclick="this.closest('tr').remove(); app.triggerAutoSave();">Delete</button></td>`;
                }

                tr.innerHTML = tds;
                body.appendChild(tr);
                this.triggerAutoSave();
            },

            async handleExcelUpload(input) {
                if (!input.files || input.files.length === 0) return;
                this.showLoader(true, "PROCESSING FILES... PLEASE WAIT");

                try {
                    // Handle multiple image uploads
                    const imageFiles = Array.from(input.files).filter(f => f.type.startsWith('image/'));
                    if (imageFiles.length > 0) {
                        const newImages = [];
                        for (const file of imageFiles) {
                            const base64 = await new Promise((resolve, reject) => {
                                const reader = new FileReader();
                                reader.onload = async (e) => {
                                    try {
                                        const compressed = await app.compressImage(e.target.result, 1500, 0.8, 'image/jpeg');
                                        resolve(compressed);
                                    } catch (err) {
                                        resolve(e.target.result);
                                    }
                                };
                                reader.onerror = reject;
                                reader.readAsDataURL(file);
                            });
                            newImages.push(`<img src="${base64}" style="width: 100%; height: auto; display: block; margin: 0 auto;">`);
                        }

                        this.state.excelHtmlPages = newImages;
                        this.state.excelFileName = input.files.length > 1 ? `${input.files.length} Images Uploaded` : imageFiles[0].name;
                        this.state.manualPageCount = this.state.excelHtmlPages.length;
                        this.state.tableData = []; // Clear manual table
                        this.renderStep2();
                        this.showToast(`Loaded ${newImages.length} image pages`);
                        this.triggerAutoSave();
                        return;
                    }

                    const file = input.files[0];
                    const fileNameLower = file.name.toLowerCase();
                    const isPdf = file.type === 'application/pdf' || fileNameLower.endsWith('.pdf');

                    if (isPdf) {
                        const pageImages = await new Promise((resolve, reject) => {
                            const reader = new FileReader();
                            reader.onload = async (e) => {
                                try {
                                    const typedarray = new Uint8Array(e.target.result);
                                    const pdf = await pdfjsLib.getDocument(typedarray).promise;
                                    const numPages = pdf.numPages;
                                    const imgs = [];

                                    for (let i = 1; i <= numPages; i++) {
                                        const page = await pdf.getPage(i);
                                        const viewport = page.getViewport({ scale: 2.0 }); // High res
                                        const canvas = document.createElement('canvas');
                                        const ctx = canvas.getContext('2d');
                                        canvas.height = viewport.height;
                                        canvas.width = viewport.width;

                                        await page.render({ canvasContext: ctx, viewport: viewport }).promise;
                                        const base64 = canvas.toDataURL('image/jpeg', 0.85);
                                        imgs.push(base64);
                                    }
                                    resolve(imgs);
                                } catch (err) {
                                    reject(err);
                                }
                            };
                            reader.onerror = reject;
                            reader.readAsArrayBuffer(file);
                        });

                        this.showPageSelectionUI(pageImages, file.name);
                        return;
                    }

                    const isExcel = fileNameLower.endsWith('.xls') || fileNameLower.endsWith('.xlsx') || fileNameLower.endsWith('.csv');
                    if (isExcel) {
                        const pageImages = await new Promise((resolve, reject) => {
                            const reader = new FileReader();
                            reader.onload = async (e) => {
                                try {
                                    const data = new Uint8Array(e.target.result);
                                    const workbook = XLSX.read(data, { type: 'array' });
                                    if (!workbook || !workbook.SheetNames || workbook.SheetNames.length === 0) {
                                        throw new Error("Could not read Excel sheets. The file might be corrupted or in an unsupported format.");
                                    }

                                    const firstSheetName = workbook.SheetNames[0];
                                    const worksheet = workbook.Sheets[firstSheetName];
                                    if (!worksheet) throw new Error("The first sheet in the Excel file is empty.");

                                    const allRows = XLSX.utils.sheet_to_json(worksheet, { header: 1, defval: "" });
                                    if (allRows.length === 0) throw new Error("Excel file is empty");

                                    const rowsPerPage = 25; // Compact paging
                                    const imgs = [];

                                    for (let i = 0; i < allRows.length; i += rowsPerPage) {
                                        const chunk = allRows.slice(i, i + rowsPerPage);

                                        // Create off-screen container rendered on-screen with near-zero opacity for reliable html2canvas capture
                                        const container = document.createElement('div');
                                        container.style.position = 'fixed';
                                        container.style.left = '0';
                                        container.style.top = '0';
                                        container.style.width = '1000px';
                                        container.style.background = '#ffffff';
                                        container.style.padding = '30px';
                                        container.style.zIndex = '-9999';
                                        container.style.opacity = '0.01';
                                        container.style.pointerEvents = 'none';

                                        const ws_chunk = XLSX.utils.aoa_to_sheet(chunk);
                                        const fullHtml = XLSX.utils.sheet_to_html(ws_chunk);
                                        const tableBodyMatch = fullHtml.match(/<table[^>]*>([\s\S]*?)<\/table>/i);
                                        const tableRowsHtml = tableBodyMatch ? tableBodyMatch[1] : fullHtml;

                                        container.innerHTML = `
                                            <div style="padding: 15px; font-family: Arial, sans-serif; background: #ffffff;">
                                                <h3 style="text-align: center; font-family: Arial, sans-serif; font-weight: bold; margin-bottom: 12px; color: #003366; text-transform: uppercase;">
                                                    ${app.state.dept || 'NDT'} INSPECTION DATA
                                                </h3>
                                                <table style="border-collapse: collapse; width: 100%; border: 1.5px solid #000; font-size: 12px;">
                                                    <style>
                                                        table { border-collapse: collapse; width: 100%; }
                                                        td, th { border: 1px solid #333 !important; padding: 6px 8px !important; text-align: center !important; font-family: sans-serif !important; font-size: 12px !important; color: #000 !important; }
                                                        tr:first-child td, tr:first-child th { background-color: #003366 !important; color: #ffffff !important; font-weight: bold !important; }
                                                    </style>
                                                    ${tableRowsHtml}
                                                </table>
                                            </div>
                                        `;
                                        document.body.appendChild(container);

                                        await new Promise(r => setTimeout(r, 200));

                                        const canvas = await html2canvas(container, {
                                            scale: 2.0,
                                            useCORS: true,
                                            logging: false
                                        });

                                        const base64 = canvas.toDataURL('image/jpeg', 0.85);
                                        imgs.push(base64);
                                        document.body.removeChild(container);
                                    }

                                    resolve(imgs);
                                } catch (err) {
                                    reject(err);
                                }
                            };
                            reader.onerror = reject;
                            reader.readAsArrayBuffer(file);
                        });

                        this.showPageSelectionUI(pageImages, file.name);
                        return;
                    }

                    alert("Unsupported file type. Please upload Excel (.xlsx, .xls), PDF (.pdf), or Image files.");
                } catch (err) {
                    alert("Error processing upload: " + err.message);
                } finally {
                    this.showLoader(false);
                    if (input) input.value = '';
                }
            },

            showPageSelectionUI(images, fileName, append = false) {
                if (!images || images.length === 0) return;

                // If only 1 page, load it directly without interrupting modal
                if (images.length === 1) {
                    const newPages = [`<img src="${images[0]}" style="width: 100%; height: auto; display: block; margin: 0 auto;">`];
                    if (append) {
                        this.state.excelHtmlPages = [...(this.state.excelHtmlPages || []), ...newPages];
                    } else {
                        this.state.excelHtmlPages = newPages;
                    }
                    this.state.excelFileName = append && this.state.excelFileName ? this.state.excelFileName + ", " + fileName : fileName;
                    this.state.manualPageCount = this.state.excelHtmlPages.length;
                    this.state.tableData = []; // Clear manual table
                    this.renderStep2();
                    this.showToast(`Loaded 1 page from "${fileName}"`);
                    this.triggerAutoSave();
                    return;
                }

                // Multi-page: show selection UI
                const overlay = document.createElement('div');
                overlay.id = 'page-selection-modal';
                overlay.style.position = 'fixed';
                overlay.style.top = '0'; overlay.style.left = '0'; overlay.style.right = '0'; overlay.style.bottom = '0';
                overlay.style.background = 'rgba(0,0,0,0.85)';
                overlay.style.zIndex = '99999';
                overlay.style.display = 'flex';
                overlay.style.flexDirection = 'column';
                overlay.style.padding = '20px';
                overlay.style.overflowY = 'auto';

                const header = document.createElement('div');
                header.innerHTML = `<h2 style="color: white; text-align: center; margin-bottom: 5px;">Select Pages from ${fileName}</h2>
                                    <p style="color: #94a3b8; text-align: center; margin-bottom: 15px;">Click on pages to toggle selection. Click 'Confirm Selection' when done.</p>`;
                overlay.appendChild(header);

                const grid = document.createElement('div');
                grid.style.display = 'grid';
                grid.style.gridTemplateColumns = 'repeat(auto-fit, minmax(220px, 1fr))';
                grid.style.gap = '20px';
                grid.style.margin = '10px 0 20px 0';

                const selectedIndexes = new Set(images.map((_, i) => i)); // Select all by default

                images.forEach((imgSrc, idx) => {
                    const card = document.createElement('div');
                    card.style.background = 'white';
                    card.style.padding = '10px';
                    card.style.borderRadius = '8px';
                    card.style.cursor = 'pointer';
                    card.style.border = '4px solid #22c55e';
                    card.style.position = 'relative';
                    card.style.transition = 'all 0.2s ease';

                    const img = document.createElement('img');
                    img.src = imgSrc;
                    img.style.width = '100%';
                    img.style.border = '1px solid #cbd5e1';
                    img.style.borderRadius = '4px';

                    const label = document.createElement('div');
                    label.innerText = `Page ${idx + 1}`;
                    label.style.textAlign = 'center';
                    label.style.fontWeight = 'bold';
                    label.style.marginTop = '8px';
                    label.style.color = '#0f172a';

                    card.onclick = () => {
                        if (selectedIndexes.has(idx)) {
                            selectedIndexes.delete(idx);
                            card.style.border = '4px solid #cbd5e1';
                            card.style.opacity = '0.5';
                        } else {
                            selectedIndexes.add(idx);
                            card.style.border = '4px solid #22c55e';
                            card.style.opacity = '1';
                        }
                    };

                    card.appendChild(img);
                    card.appendChild(label);
                    grid.appendChild(card);
                });

                overlay.appendChild(grid);

                const btnContainer = document.createElement('div');
                btnContainer.style.display = 'flex';
                btnContainer.style.justifyContent = 'center';
                btnContainer.style.gap = '20px';
                btnContainer.style.marginTop = 'auto';
                btnContainer.style.padding = '20px 0';

                const confirmBtn = document.createElement('button');
                confirmBtn.className = 'btn btn-primary';
                confirmBtn.innerText = 'Confirm Selection';
                confirmBtn.style.width = '200px';
                confirmBtn.onclick = () => {
                    const newPages = [];
                    for (let i = 0; i < images.length; i++) {
                        if (selectedIndexes.has(i)) {
                            newPages.push(`<img src="${images[i]}" style="width: 100%; height: auto; display: block; margin: 0 auto;">`);
                        }
                    }

                    if (newPages.length === 0) {
                        this.clearExcel();
                        if (overlay.parentNode) document.body.removeChild(overlay);
                        return;
                    }

                    if (append) {
                        this.state.excelHtmlPages = [...(this.state.excelHtmlPages || []), ...newPages];
                    } else {
                        this.state.excelHtmlPages = newPages;
                    }

                    this.state.excelFileName = append && this.state.excelFileName ? this.state.excelFileName + ", " + fileName : fileName;
                    this.state.manualPageCount = this.state.excelHtmlPages.length;
                    this.state.tableData = []; // Clear manual table
                    this.renderStep2();
                    this.showToast(`Selected ${newPages.length} pages from "${fileName}"`);
                    if (overlay.parentNode) document.body.removeChild(overlay);
                    this.triggerAutoSave();
                };

                const cancelBtn = document.createElement('button');
                cancelBtn.className = 'btn';
                cancelBtn.innerText = 'Cancel';
                cancelBtn.style.background = '#64748b';
                cancelBtn.style.color = 'white';
                cancelBtn.style.width = '200px';
                cancelBtn.onclick = () => {
                    if (overlay.parentNode) document.body.removeChild(overlay);
                };

                btnContainer.appendChild(cancelBtn);
                btnContainer.appendChild(confirmBtn);
                overlay.appendChild(btnContainer);

                document.body.appendChild(overlay);
            },

            removeExcelPage(idx) {
                if (this.state.excelHtmlPages && this.state.excelHtmlPages.length > idx) {
                    this.state.excelHtmlPages.splice(idx, 1);
                    this.state.manualPageCount = this.state.excelHtmlPages.length;
                    if (this.state.excelHtmlPages.length === 0) {
                        this.clearExcel();
                    } else {
                        this.renderStep2();
                        this.triggerAutoSave();
                    }
                }
            },

            clearExcel() {
                this.state.excelFileName = '';
                this.state.excelHtmlPages = [];
                this.state.manualPageCount = 0;
                this.state.tableData = [];
                const fileInput = document.getElementById('excel-upload');
                if (fileInput) fileInput.value = '';
                const excelInfo = document.getElementById('excel-info');
                if (excelInfo) excelInfo.style.display = 'none';
                const imgPreview = document.getElementById('data-image-preview');
                if (imgPreview) {
                    imgPreview.innerHTML = '';
                    imgPreview.style.display = 'none';
                }
                const step2TableContainer = document.getElementById('step2-table-container') || document.querySelector('#screen-step-2 .table-container');
                if (step2TableContainer) step2TableContainer.style.display = 'block';
                const dataTable = document.getElementById('data-table');
                if (dataTable) dataTable.style.display = 'table';
                this.renderStep2();
                this.triggerAutoSave();
                this.showToast('Data cleared. Manual table restored.');
            },

            renderStep3() {
                const container = document.getElementById('image-grid');
                const imagesPerPage = this.state.grid.rows * this.state.grid.cols;

                const controls = document.getElementById('step3-controls');
                if (controls) {
                    controls.style.display = this.isClientRole() ? 'none' : 'flex';
                }

                document.getElementById('grid-rows').innerText = this.state.grid.rows;
                document.getElementById('grid-cols').innerText = this.state.grid.cols;

                // Set container to a flexible vertical flex layout holding paginated blocks
                container.style.display = 'flex';
                container.style.flexDirection = 'column';
                container.style.gap = '25px';

                const maxActiveIdx = this.state.images.reduce((max, img, idx) => (img && img.src) ? idx : max, -1);
                let numPages = Math.max(1, Math.ceil((maxActiveIdx + 1) / imagesPerPage));
                const lastSlotIdx = numPages * imagesPerPage - 1;
                if (this.state.images[lastSlotIdx] && this.state.images[lastSlotIdx].src) {
                    numPages++;
                }

                let html = '';
                for (let p = 0; p < numPages; p++) {
                    let pageCardsHtml = '';
                    let activeCardCount = 0;

                    for (let i = p * imagesPerPage; i < (p + 1) * imagesPerPage; i++) {
                        const img = this.state.images[i] || { src: '', caption: '' };

                        if (this.isClientRole() && !img.src) {
                            continue; // Do not render empty upload slots for clients
                        }

                        activeCardCount++;
                        const clickHandler = this.isClientRole() ? '' : `onclick="app.triggerImageUpload(${i})"`;
                        const cursorStyle = this.isClientRole() ? 'cursor: default;' : 'cursor: pointer;';

                        pageCardsHtml += `
                            <div class="image-card" ${clickHandler} style="border: 1px dashed var(--border-color); border-radius: 8px; aspect-ratio: 4/3; display: flex; flex-direction: column; align-items: center; justify-content: center; ${cursorStyle} position: relative; background: #fafafa; transition: border-color 0.2s ease;">
                                ${img.src ? `
                                    <img src="${img.src}" style="width: 100%; height: 100%; object-fit: cover; border-radius: 8px 8px 0 0;">
                                    ${this.isClientRole() ? '' : `<div class="remove-img" onclick="event.stopPropagation(); app.removeImage(${i})">&times;</div>`}
                                ` : '<span style="font-weight: bold; color: var(--text-muted); font-size: 0.85rem;">TAP TO UPLOAD</span>'}
                                <input type="file" id="img-input-${i}" style="display: none;" accept="image/*" onchange="app.handleImage(this, ${i})">
                                <input type="text" class="image-caption" placeholder="No Caption" value="${img.caption || ''}" 
                                       onclick="event.stopPropagation()" onchange="app.updateImageCaption(${i}, this.value)"
                                       ${this.isClientRole() ? 'readonly' : ''}
                                       style="width: 100%; padding: 8px; border: none; border-top: 1px solid var(--border-color); font-size: 0.8rem; border-radius: 0 0 8px 8px; outline: none; background: white; text-align: center;">
                            </div>
                        `;
                    }

                    // Only render page blocks if they contain active cards for the client role (or if staff role)
                    if (activeCardCount > 0 || !this.isClientRole()) {
                        html += `
                            <div class="image-page-block" style="border: 2px solid var(--primary-navy); border-radius: 12px; padding: 15px; background: #fff; box-shadow: var(--shadow);">
                                <div style="font-weight: bold; color: var(--primary-navy); margin-bottom: 12px; border-bottom: 2px solid var(--secondary-gold); padding-bottom: 5px; display: flex; justify-content: space-between; font-size: 0.95rem; font-family: 'Barlow Condensed', sans-serif; letter-spacing: 0.5px;">
                                    <span>IMAGE PAGE ${p + 1}</span>
                                    <span style="font-size: 0.8rem; color: var(--text-muted); font-family: 'Source Sans 3', sans-serif;">${this.state.grid.rows} rows &times; ${this.state.grid.cols} cols layout</span>
                                </div>
                                <div style="display: grid; grid-template-columns: repeat(${this.state.grid.cols}, 1fr); gap: 15px;">
                                    ${pageCardsHtml}
                                </div>
                            </div>
                        `;
                    }
                }
                container.innerHTML = html;
            },

            adjustGrid(type, delta) {
                if (type === 'rows') this.state.grid.rows = Math.max(1, Math.min(5, this.state.grid.rows + delta));
                if (type === 'cols') this.state.grid.cols = Math.max(1, Math.min(4, this.state.grid.cols + delta));
                this.renderStep3();
                this.triggerAutoSave();
            },

            triggerImageUpload(idx) {
                if (this.isClientRole()) return;
                const input = document.getElementById(`img-input-${idx}`);
                if (input) input.click();
            },

            async handleImage(input, idx) {
                if (this.isClientRole()) return;
                if (!input.files || !input.files[0]) return;
                const file = input.files[0];
                this.showLoader(true);
                this.updateLoaderStatus("Processing image...");

                const reader = new FileReader();
                reader.onload = async (e) => {
                    try {
                        const compressed = await this.compressImage(e.target.result);
                        this.state.images[idx] = {
                            src: compressed,
                            caption: this.state.images[idx]?.caption || '',
                            fileName: file.name
                        };
                        input.value = '';
                        this.renderStep3();
                        this.triggerAutoSave();
                    } catch (err) {
                        console.error("Image processing error:", err);
                    } finally {
                        this.showLoader(false);
                    }
                };
                reader.readAsDataURL(file);
            },

            async handleBulkImageUpload(input) {
                if (this.isClientRole()) return;
                if (!input.files || input.files.length === 0) return;
                const files = Array.from(input.files);
                this.showLoader(true, `PROCESSING ${files.length} IMAGES...`);

                try {
                    for (const file of files) {
                        const base64 = await new Promise((resolve) => {
                            const reader = new FileReader();
                            reader.onload = (e) => resolve(e.target.result);
                            reader.readAsDataURL(file);
                        });

                        const compressed = await this.compressImage(base64);

                        // Find first empty slot
                        let emptyIdx = -1;
                        const totalSlots = this.state.grid.rows * this.state.grid.cols;

                        for (let i = 0; i < Math.max(totalSlots, this.state.images.length); i++) {
                            if (!this.state.images[i] || !this.state.images[i].src) {
                                emptyIdx = i;
                                break;
                            }
                        }

                        if (emptyIdx === -1) emptyIdx = this.state.images.length;

                        this.state.images[emptyIdx] = {
                            src: compressed,
                            caption: '',
                            fileName: file.name
                        };
                    }

                    // Let pagination handle the flow on render; no row expansion needed
                    this.renderStep3();
                    this.showToast(`Successfully uploaded ${files.length} images`);
                    this.triggerAutoSave();
                } catch (err) {
                    console.error("Bulk upload error:", err);
                    this.showToast("Error uploading some images");
                } finally {
                    input.value = '';
                    this.showLoader(false);
                }
            },

            removeImage(idx) {
                if (this.isClientRole()) return;
                if (confirm("Remove this image?")) {
                    this.state.images[idx] = null;
                    this.renderStep3();
                    this.triggerAutoSave();
                }
            },

            updateImageCaption(idx, val) {
                if (!this.state.images[idx]) this.state.images[idx] = { src: '', caption: '' };
                this.state.images[idx].caption = val;
                this.triggerAutoSave();
            },

            renderStep4() {
                const container = document.getElementById('signature-container');
                const roles = CONFIG.signatures;

                let html = '';
                roles.forEach((role, idx) => {
                    const sigId = `sig_${idx}`;
                    const sig = this.state.signatures[sigId] || { name: '', level: 'NDT LEVEL II', image: '', date: '' };

                    const isLocked = this.isClientRole() && idx < 2;
                    const clickHandler = isLocked ? '' : `onclick="app.openSignature('${sigId}', '${role}')"`;
                    const readonlyAttr = isLocked ? 'readonly' : '';
                    const disableDate = isLocked ? 'disabled' : '';
                    const cursorStyle = isLocked ? 'cursor: default;' : 'cursor: pointer;';

                    html += `
                <div class="signature-box">
                    <div style="font-weight: bold; margin-bottom: 10px;">${role}</div>
                    <div class="sig-canvas-placeholder" ${clickHandler} style="${cursorStyle}">
                        ${sig.image ? `<img src="${sig.image}" style="max-height: 80px;">` : (isLocked ? 'NOT SIGNED' : 'TAP TO SIGN')}
                    </div>
                    ${isLocked ? '' : `
                    <div style="margin-bottom: 10px;">
                        <button class="btn btn-gold" style="padding: 5px; font-size: 0.7rem; width: auto;" onclick="event.stopPropagation(); document.getElementById('sig-upload-${sigId}').click()">Upload Sign</button>
                        <input type="file" id="sig-upload-${sigId}" style="display: none;" accept="image/*" onchange="app.handleSignatureUpload(this, '${sigId}')">
                    </div>
                    `}
                    <input type="text" placeholder="Name" value="${sig.name}" onchange="app.updateSigInfo('${sigId}', 'name', this.value)" ${readonlyAttr} style="width: 100%; text-align: center; margin-bottom: 5px; border: 1px solid var(--border-color); padding: 4px; border-radius: 4px;">
                    <input type="text" placeholder="NDT Level (e.g. NDT LEVEL II)" value="${sig.level}" onchange="app.updateSigInfo('${sigId}', 'level', this.value)" ${readonlyAttr} style="width: 100%; text-align: center; margin-bottom: 5px; border: 1px solid var(--border-color); padding: 4px; border-radius: 4px; font-size: 0.8rem;">
                    <input type="date" value="${sig.date || ''}" onchange="app.updateSigInfo('${sigId}', 'date', this.value)" ${disableDate} style="width: 100%; text-align: center; border: 1px solid var(--border-color); padding: 4px; border-radius: 4px; font-size: 0.8rem; color: var(--text-muted);">
                </div>
            `;
                });
                container.innerHTML = html;
            },

            updateSigInfo(sigId, field, val) {
                if (!this.state.signatures[sigId]) this.state.signatures[sigId] = { name: '', level: 'NDT LEVEL II', image: '', date: '' };
                this.state.signatures[sigId][field] = val;
                this.triggerAutoSave();
            },

            /** SIGNATURE CANVAS LOGIC */
            setupSignatureCanvas() {
                const canvas = document.getElementById('signature-canvas');
                const ctx = canvas.getContext('2d');
                let drawing = false;

                const start = (e) => {
                    drawing = true;
                    ctx.beginPath();
                    const pos = this.getCanvasPos(e);
                    ctx.moveTo(pos.x, pos.y);
                };

                const move = (e) => {
                    if (!drawing) return;
                    const pos = this.getCanvasPos(e);
                    ctx.lineTo(pos.x, pos.y);
                    ctx.stroke();
                };

                const stop = () => drawing = false;

                canvas.addEventListener('mousedown', start);
                canvas.addEventListener('mousemove', move);
                canvas.addEventListener('mouseup', stop);
                canvas.addEventListener('touchstart', (e) => { e.preventDefault(); start(e.touches[0]); });
                canvas.addEventListener('touchmove', (e) => { e.preventDefault(); move(e.touches[0]); });
                canvas.addEventListener('touchend', stop);

                ctx.lineWidth = 2;
                ctx.lineCap = 'round';
                ctx.strokeStyle = '#000';

                // Handle resizing
                window.addEventListener('resize', () => {
                    canvas.width = canvas.offsetWidth;
                    canvas.height = canvas.offsetHeight;
                });
            },

            getCanvasPos(e) {
                const canvas = document.getElementById('signature-canvas');
                const rect = canvas.getBoundingClientRect();
                return {
                    x: e.clientX - rect.left,
                    y: e.clientY - rect.top
                };
            },

            openSignature(sigId, role) {
                this.activeSigId = sigId;
                const modal = document.getElementById('sig-modal');
                const canvas = document.getElementById('signature-canvas');
                const ctx = canvas.getContext('2d');
                document.getElementById('sig-title').innerText = role;
                modal.style.display = 'flex';

                // Set canvas size
                canvas.width = canvas.offsetWidth;
                canvas.height = canvas.offsetHeight;

                this.clearSignature();

                // Load existing signature if it exists
                const sig = this.state.signatures[sigId];
                if (sig && sig.image) {
                    const img = new Image();
                    img.crossOrigin = "anonymous";
                    img.onload = () => {
                        // Draw image to fit canvas
                        const ratio = Math.min(canvas.width / img.width, canvas.height / img.height);
                        const nw = img.width * ratio;
                        const nh = img.height * ratio;
                        ctx.drawImage(img, (canvas.width - nw) / 2, (canvas.height - nh) / 2, nw, nh);
                    };
                    img.src = sig.image;
                }
            },

            clearSignature() {
                const canvas = document.getElementById('signature-canvas');
                const ctx = canvas.getContext('2d');
                ctx.clearRect(0, 0, canvas.width, canvas.height);
            },

            async saveSignature() {
                const canvas = document.getElementById('signature-canvas');
                const rawImgData = canvas.toDataURL('image/png');

                // Compress signature (smaller than photos)
                const imgData = await this.compressImage(rawImgData, 600, 0.6, 'image/png');

                if (!this.state.signatures[this.activeSigId]) {
                    this.state.signatures[this.activeSigId] = { name: '', level: 'NDT LEVEL II', image: '', date: '' };
                }
                this.state.signatures[this.activeSigId].image = imgData;
                document.getElementById('sig-modal').style.display = 'none';
                this.renderStep4();
                this.triggerAutoSave();
            },

            handleSignatureUpload(input, sigId) {
                const file = input.files[0];
                if (!file) return;
                const reader = new FileReader();
                reader.onload = async (e) => {
                    const compressed = await this.compressImage(e.target.result, 600, 0.6, 'image/png');
                    if (!this.state.signatures[sigId]) {
                        this.state.signatures[sigId] = { name: '', level: 'NDT LEVEL II', image: '', date: '' };
                    }
                    this.state.signatures[sigId].image = compressed;
                    this.renderStep4();
                    this.triggerAutoSave();
                };
                reader.readAsDataURL(file);
            },

            /** PREVIEW LOGIC */
            renderPreview() {
                const container = document.getElementById('preview-container');
                const config = CONFIG.departments[this.state.dept];
                const data = this.state.reportData;
                const title = this.state.customTitle || config.title;

                const orientationStyles = this.state.orientation === 'landscape' ? `
                    <style class="orientation-override">
                        @page {
                            size: A4 landscape !important;
                            margin: 0 !important;
                        }
                        .preview-page {
                            width: 297mm !important;
                            height: 210mm !important;
                            min-height: 210mm !important;
                            max-height: 210mm !important;
                            padding: 6mm 8mm 3mm 8mm !important;
                        }
                        .preview-container {
                            width: 297mm !important;
                        }
                        @media print {
                            @page {
                                size: A4 landscape !important;
                                margin: 0 !important;
                            }
                            .preview-page {
                                width: 297mm !important;
                                height: 210mm !important;
                                min-height: 210mm !important;
                                max-height: 210mm !important;
                                page-break-after: always !important;
                            }
                            html, body {
                                width: 297mm !important;
                                height: 210mm !important;
                            }
                        }
                    </style>
                ` : `
                    <style class="orientation-override">
                        @page {
                            size: A4 portrait !important;
                            margin: 0 !important;
                        }
                        .preview-page {
                            width: 210mm !important;
                            height: 297mm !important;
                            min-height: 297mm !important;
                            max-height: 297mm !important;
                        }
                        .preview-container {
                            width: 210mm !important;
                        }
                        @media print {
                            @page {
                                size: A4 portrait !important;
                                margin: 0 !important;
                            }
                            .preview-page {
                                width: 210mm !important;
                                height: 297mm !important;
                                min-height: 297mm !important;
                                max-height: 297mm !important;
                                page-break-after: always !important;
                            }
                            html, body {
                                width: 210mm !important;
                                height: 297mm !important;
                            }
                        }
                    </style>
                `;

                const getFieldsHtml = (fieldsArray) => {
                    if (this.state.orientation === 'landscape') {
                        return `
                            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 0px 20px; padding: 3px 0;">
                                ${fieldsArray.map(f => {
                            const id = f.replace(/[^A-Z0-9]/g, '_');
                            return `
                                        <div style="display: grid; grid-template-columns: 140px 10px 1fr; font-size: 7.5pt; line-height: 1.25;">
                                            <div style="font-weight: bold; padding: 1px 5px;">${f}</div>
                                            <div style="padding: 1px 0; text-align: center;">:</div>
                                            <div style="padding: 1px 5px; word-break: break-word; font-weight: normal;">${data[id] || ''}</div>
                                        </div>
                                    `;
                        }).join('')}
                            </div>
                        `;
                    } else {
                        return `
                            <div style="padding: 0;">
                                ${fieldsArray.map(f => {
                            const id = f.replace(/[^A-Z0-9]/g, '_');
                            return `
                                        <div style="display: grid; grid-template-columns: 180px 10px 1fr; font-size: 8pt; line-height: 1.3;">
                                            <div style="font-weight: bold; padding: 0 10px;">${f}</div>
                                            <div style="padding: 0; text-align: center;">:</div>
                                            <div style="padding: 0 10px; font-weight: normal;">${data[id] || ''}</div>
                                        </div>
                                    `;
                        }).join('')}
                            </div>
                        `;
                    }
                };

                const getTextareasHtml = (textareasArray) => {
                    const labelWidth = this.state.orientation === 'landscape' ? '140px' : '180px';
                    return `
                        <div style="display: grid; grid-template-columns: ${labelWidth} 10px 1fr; padding: 0;">
                            ${textareasArray.map(f => {
                        const id = f.replace(/[^A-Z0-9]/g, '_');
                        return `
                                    <div style="font-weight: bold; padding: 0 10px; font-size: 8pt; line-height: 1.3;">${f}</div>
                                    <div style="padding: 0; text-align: center;">:</div>
                                    <div style="padding: 0 10px; font-weight: normal; font-size: 8pt; line-height: 1.3; white-space: pre-line;">${data[id] || ''}</div>
                                `;
                    }).join('')}
                        </div>
                    `;
                };

                const sharedSignatures = `
                    <div style="border-top: 2px solid #000; margin-top: auto; padding: 0;">
                        <div style="display: grid; grid-template-columns: repeat(4, 1fr); border: 1px solid #000; background: #fff;">
                            ${CONFIG.signatures.map((role, idx) => {
                    const sigId = `sig_${idx}`;
                    const s = this.state.signatures[sigId] || {};
                    const sigDate = s.date ? (() => { const d = new Date(s.date); return String(d.getDate()).padStart(2, '0') + '.' + String(d.getMonth() + 1).padStart(2, '0') + '.' + d.getFullYear(); })() : '';
                    return `
                                    <div style="border-right: ${idx < 3 ? '1px solid #000' : 'none'}; padding: 4px; height: ${this.state.orientation === 'landscape' ? '100px' : '130px'}; position: relative; display: flex; flex-direction: column; font-family: 'Source Sans 3', sans-serif;">
                                        <div style="font-size: 7.5pt; font-weight: bold;">${role}</div>
                                        <div style="font-size: 7.5pt;">Name: <span style="font-weight: normal;">${s.name || ''}</span></div>
                                        <div style="font-size: 7pt; font-weight: bold; color: #000;">${s.level || ''}</div>
                                        <div style="flex: 1; min-height: 0; display: flex; align-items: center; justify-content: center; overflow: hidden; margin: 2px 0;">
                                            ${s.image ? `<img src="${s.image}" style="width: 100%; height: 100%; object-fit: contain;">` : ''}
                                        </div>
                                        <div style="border-top: 1px solid #000; font-size: 6.5pt; font-weight: bold; margin-top: auto; display: flex; justify-content: space-between; padding-top: 2px;">
                                            <span>SIGNATURE</span>
                                            <span>DATE: ${sigDate}</span>
                                        </div>
                                    </div>
                                `;
                }).join('')}
                        </div>
                        <div style="display: flex; justify-content: space-between; font-size: 5.5pt; padding: 1px 5px; font-family: 'Source Sans 3', sans-serif; font-weight: bold;">
                            <span>${this.state.dept === 'PMI' ? `REPORT NO : ${data.REPORT_NO || ''}` : ''}</span>
                            <span>FORM NO : ${config.formNo}</span>
                        </div>
                    </div>
                `;

                const sharedTerms = `
                    <div style="margin-top: 1mm; font-size: 5.5pt; color: #333; line-height: 1.1; font-family: 'Source Sans 3', sans-serif;">
                        <p style="margin: 0; font-weight: bold; margin-bottom: 1px;">The report is issued under the following terms and conditions:</p>
                        <p style="margin: 0;">(1) The report shall not be reproduced in part or in full unless approved in writing has been given by MASTERSCAN ENGINEERING.</p>
                        <p style="margin: 0;">(2) The report shall not be used in any publicity material without the written consent of MASTERSCAN ENGINEERING.</p>
                        <p style="margin: 0;">(3) MASTERSCAN ENGINEERING agrees to use reasonable diligence in the manner of performing the tests, inspections or services but no warranties are given and none may be implied directly or indirectly relating to MASTERSCAN ENGINEERING test results, services or facilities.</p>
                        <p style="margin: 0;">(4) MASTERSCAN ENGINEERING shall under no circumstances be liable for collateral, special or consequential damage.</p>
                        <p style="margin: 0;">(5) This is a test report and not a MASTERSCAN certificate of quality. The significance of the report is subject to the adequacy and representative character of the sample(s) and to the comprehensiveness of the tests, examinations or surveys requested or made.</p>
                        <p style="margin: 0;">(6) The test report is prepared based on the test(s) requested and on the specific items submitted / sampled to MASTERSCAN ENGINEERING for testing. MASTERSCAN ENGINEERING assumes no responsibility for variations in quality or other characteristics of products produced and supplied under which MASTERSCAN ENGINEERING has no control.</p>
                        <p style="margin: 0;">(7) The results reported herein have been performed in accordance with the terms of accreditation under the Singapore Accreditation Council.</p>
                    </div>
                `;

                const getLogoHtml = () => `
                    <div style="text-align: center; margin-bottom: 8px;">
                        <img src="header logo.png" style="width: 100%; display: block; margin: 0 auto;">
                    </div>
                `;

                const getPageInfoHtml = (pageNum, totalPages) => {
                    if (this.state.dept === 'PMI' && pageNum === 1) {
                        return `
                            <div style="display: flex; justify-content: flex-end; font-family: 'Source Sans 3', sans-serif; font-size: 8.5pt; line-height: 1.3; padding: 5px 10px 5px 0; text-align: right; font-weight: bold;">
                                <div>
                                    PAGE : <span style="font-weight: normal;">${pageNum} OF ${totalPages}</span>
                                </div>
                            </div>
                        `;
                    }
                    return `
                        <div style="display: flex; justify-content: flex-end; font-family: 'Source Sans 3', sans-serif; font-size: 8.5pt; line-height: 1.3; padding: 5px 10px 5px 0; text-align: right; font-weight: bold;">
                            <div>
                                REPORT NO : <span style="font-weight: normal;">${data.REPORT_NO || ''}</span><br>
                                MSE/REF/NO : <span style="font-weight: normal;">${data.REF_NO || ''}</span><br>
                                TESTED DATE : <span style="font-weight: normal;">${data.CREATED_DATE || data.DATE || this.state.date || ''}</span><br>
                                PAGE : <span style="font-weight: normal;">${pageNum} OF ${totalPages}</span>
                            </div>
                        </div>
                    `;
                };

                const getSecondaryPageHeader = (pageNum, totalPages) => {
                    if (this.state.dept === 'PMI') {
                        return `
                            <div style="border-bottom: 1px solid #000; text-align: center; padding: 5px; font-weight: bold; font-family: 'Source Sans 3', sans-serif; font-size: 11pt; text-transform: uppercase;">
                                ${title}
                            </div>
                            <div style="display: flex; justify-content: flex-end; padding: 2px 10px; font-family: 'Source Sans 3', sans-serif; font-size: 8.5pt; font-weight: bold; border-bottom: 1px solid #000;">
                                <span>PAGE : <span style="font-weight: normal;">${pageNum} OF ${totalPages}</span></span>
                            </div>
                        `;
                    }
                    return `
                        <div style="border-bottom: 1px solid #000; text-align: center; padding: 5px; font-weight: bold; font-family: 'Source Sans 3', sans-serif; font-size: 11pt; text-transform: uppercase;">
                            ${title}
                        </div>
                        <div style="display: flex; justify-content: space-between; padding: 2px 10px; font-family: 'Source Sans 3', sans-serif; font-size: 8.5pt; font-weight: bold; border-bottom: 1px solid #000;">
                            <span>REPORT NO : <span style="font-weight: normal;">${data.REPORT_NO || ''}</span></span>
                            <span>PAGE : <span style="font-weight: normal;">${pageNum} OF ${totalPages}</span></span>
                        </div>
                    `;
                };

                // 1. CHUNK TABLE DATA - Only process rows that actually have data
                const filteredTableData = (this.state.tableData || []).filter(row => this.hasRowData(row));
                const tableChunks = [];
                let currentIndex = 0;

                const maxRows = this.state.orientation === 'landscape' ? 12 : 20;
                const maxTallRows = this.state.orientation === 'landscape' ? 9 : 15;

                if (filteredTableData.length > 0) {
                    if (this.state.dept === 'PMI') {
                        // For PMI, first chunk has exactly 1 row (pre-verification on Page 1)
                        const firstRowChunk = filteredTableData.slice(0, 1);
                        tableChunks.push({ rows: firstRowChunk, startIdx: 0 });
                        currentIndex = 1;

                        // Remaining rows go into standard chunks (up to maxRows per page)
                        while (currentIndex < filteredTableData.length) {
                            let chunkSize = maxRows;
                            const potentialRows = filteredTableData.slice(currentIndex, currentIndex + maxRows);
                            const hasTallRow = potentialRows.some(row =>
                                Object.values(row).some(v => v && (v.toString().length > 60 || v.toString().includes('\n')))
                            );
                            if (hasTallRow) chunkSize = maxTallRows;

                            const chunk = filteredTableData.slice(currentIndex, currentIndex + chunkSize);
                            tableChunks.push({ rows: chunk, startIdx: currentIndex });
                            currentIndex += chunkSize;

                            if (chunkSize <= 0) break;
                        }
                    } else {
                        while (currentIndex < filteredTableData.length) {
                            let chunkSize = maxRows;
                            const potentialRows = filteredTableData.slice(currentIndex, currentIndex + maxRows);
                            const hasTallRow = potentialRows.some(row =>
                                Object.values(row).some(v => v && (v.toString().length > 60 || v.toString().includes('\n')))
                            );
                            if (hasTallRow) chunkSize = maxTallRows;

                            const chunk = filteredTableData.slice(currentIndex, currentIndex + chunkSize);
                            tableChunks.push({ rows: chunk, startIdx: currentIndex });
                            currentIndex += chunkSize;

                            if (chunkSize <= 0) break;
                        }
                    }
                }

                const activeImages = this.state.images.filter(img => img && img.src);
                const imagesPerPage = this.state.grid.rows * this.state.grid.cols;
                const numImagePages = activeImages.length > 0 ? Math.ceil(activeImages.length / imagesPerPage) : 0;

                const hasExcelPages = !!(this.state.excelHtmlPages && this.state.excelHtmlPages.length > 0);
                const numDataPages = this.state.dept === 'PMI'
                    ? (hasExcelPages ? 1 + this.state.excelHtmlPages.length : 1 + Math.max(0, tableChunks.length - 1))
                    : (hasExcelPages ? 1 + this.state.excelHtmlPages.length : 1 + tableChunks.length);

                const totalPages = numDataPages + numImagePages;

                // Shared column weights and helper functions for rendering preview tables
                const flatCols = this.getFlatColumns();
                const knownWeights = {
                    'S/N': 2, 'TAID NO.': 5, 'LINE NO.': 5, 'JOINT NO': 4,
                    'SIZE': 3, 'SCH (THK)': 4, 'WELDING PROCESS': 5,
                    'WPS NO': 4, 'WELD TYPE': 4, "MAT'L": 4,
                    'DISTANCE FROM REFERENCE POINT(MM)': 7, 'TYPE OF INDICATION': 6,
                    'RESULT': 4, 'REMARKS': 8, 'ROOT': 4, 'CAPPING': 4,
                    // PMI columns:
                    'Sr.No': 2, 'Part Number': 4.5, 'Serial Number (SFO)': 4.5,
                    'Reading No': 3, 'Item': 4.5, 'Design Material': 4.5, 'PMI Result': 4.5,
                    'Cr': 2.5, 'Ni': 2.5, 'Mo': 2.5, 'Nb': 2.5, 'Ti': 2.5, 'Acceptance (Yes/No)': 3.5
                };
                const defaultWeight = 4;
                let totalWidthPx = 0;
                this.state.customHeaders.forEach(h => {
                    if (h.type === 'normal') {
                        const w = parseInt(h.width) || (knownWeights[h.text] * 10) || (defaultWeight * 10);
                        totalWidthPx += w;
                    } else {
                        h.subColumns.forEach((sub, j) => {
                            const w = parseInt(h.subWidths && h.subWidths[j]) || (knownWeights[sub] * 10) || (defaultWeight * 10);
                            totalWidthPx += w;
                        });
                    }
                });

                const getTableHtml = (chunk) => {
                    if (!chunk || !chunk.rows || chunk.rows.length === 0) return '';
                    const hasGroup = this.state.customHeaders.some(h => h.type === 'group');
                    return `
                        <table style="font-size: 5.5pt; width: 100%; table-layout: fixed; border-collapse: collapse; font-family: 'Source Sans 3', sans-serif; text-transform: uppercase; background: #fff; color: #000; margin-top: 5px; margin-bottom: 5px;">
                            <style>
                                .preview-page table { table-layout: fixed; width: 100%; }
                                .preview-page th, .preview-page td { white-space: normal !important; word-wrap: break-word !important; overflow-wrap: break-word !important; word-break: break-word !important; }
                                .preview-page th { background: #fff !important; color: #000 !important; border: 1px solid #000 !important; }
                            </style>
                            <thead>
                                ${(() => {
                            let tr1 = `<tr style="font-size: 5.5pt;">`;
                            let tr2 = hasGroup ? `<tr style="font-size: 5.5pt;">` : '';

                            this.state.customHeaders.forEach(h => {
                                let wPx = 0;
                                if (h.type === 'normal') {
                                    wPx = parseInt(h.width) || (knownWeights[h.text] * 10) || (defaultWeight * 10);
                                    const pctW = `width: ${(wPx / totalWidthPx * 100).toFixed(1)}%;`;
                                    tr1 += `<th ${hasGroup ? 'rowspan="2"' : ''} style="border: 1px solid #000; padding: 1px 2px; text-align: center; vertical-align: middle; ${pctW}">${h.text}</th>`;
                                } else {
                                    h.subColumns.forEach((s, j) => {
                                        wPx += parseInt(h.subWidths && h.subWidths[j]) || (knownWeights[s] * 10) || (defaultWeight * 10);
                                    });
                                    const pctW = `width: ${(wPx / totalWidthPx * 100).toFixed(1)}%;`;
                                    tr1 += `<th colspan="${h.subColumns.length}" style="border: 1px solid #000; padding: 1px 2px; text-align: center; ${pctW}">${h.text}</th>`;

                                    h.subColumns.forEach((sub, j) => {
                                        const subWPx = parseInt(h.subWidths && h.subWidths[j]) || (knownWeights[sub] * 10) || (defaultWeight * 10);
                                        const subPctW = `width: ${(subWPx / totalWidthPx * 100).toFixed(1)}%;`;
                                        tr2 += `<th style="border: 1px solid #000; padding: 1px 2px; text-align: center; ${subPctW}">${sub}</th>`;
                                    });
                                }
                            });
                            return tr1 + '</tr>' + (hasGroup ? tr2 + '</tr>' : '');
                        })()}
                            </thead>
                            <tbody>
                                ${chunk.rows.map((row, rowIdx) => `
                                    <tr style="min-height: 18px;">
                                        ${flatCols.map((c, colIdx) => {
                                            if (row._hidden && row._hidden[colIdx]) return '';
                                            let val = row['col_' + colIdx] || '';
                                            if ((c === 'S/N' || c === 'Sr.No') && !val) val = chunk.startIdx + rowIdx + 1;
                                            const colspan = row._colspans && row._colspans[colIdx] ? `colspan="${row._colspans[colIdx]}"` : '';
                                            return `<td ${colspan} style="border: 1px solid #000; padding: 1px 2px; text-align: center; font-size: 6pt;">${val}</td>`;
                                        }).join('')}
                                    </tr>
                                `).join('')}
                            </tbody>
                        </table>
                    `;
                };

                let fullHtml = orientationStyles;

                // PAGE 1: DETAILS & FIRST ROW
                if (this.state.dept === 'PMI') {
                    fullHtml += `
                        <div class="preview-page" style="border: none; border-top: 1px solid #000;">
                            ${getLogoHtml()}
                            <div style="border: 1.5px solid #000; padding: 0; flex: 1; display: flex; flex-direction: column;">
                                ${getPageInfoHtml(1, totalPages)}
                                <h2 style="text-align: center; text-decoration: underline; margin: 5px 0; font-family: 'Source Sans 3', sans-serif; font-size: 13pt; font-weight: bold; text-transform: uppercase;">${title}</h2>

                                <div style="font-family: 'Source Sans 3', sans-serif; font-size: 8pt; flex: 1; display: flex; flex-direction: column;">
                                    ${getFieldsHtml(config.fields)}
                                    <div style="border-top: 2px solid #000; margin: 2px 0;"></div>
                                    ${getTextareasHtml(config.textareas)}
                                    
                                    <!-- Page 1 Table (Exactly the first row) -->
                                    ${getTableHtml(tableChunks[0])}

                                    ${sharedSignatures}
                                </div>
                            </div>
                        </div>
                    `;
                } else if (this.state.dept === 'UT') {
                    fullHtml += `
                        <div class="preview-page" style="border: none; border-top: 1px solid #000;">
                            ${getLogoHtml()}
                            <div style="border: 1.5px solid #000; padding: 0; flex: 1; display: flex; flex-direction: column;">
                                ${getPageInfoHtml(1, totalPages)}
                                <h2 style="text-align: center; text-decoration: underline; margin: 3px 0; font-family: 'Source Sans 3', sans-serif; font-size: 13pt; font-weight: bold; text-transform: uppercase;">${title}</h2>

                                <div style="font-family: 'Source Sans 3', sans-serif; font-size: 7.5pt; flex: 1; display: flex; flex-direction: column; padding: 5px;">
                                    
                                    <!-- Table 1: Client & Project Details -->
                                    <table style="width: 100%; border-collapse: collapse; font-family: 'Source Sans 3', sans-serif; font-size: 7.5pt; border: 1px solid #000; text-transform: uppercase; margin-bottom: 5px;">
                                        <tr>
                                            <td rowspan="2" style="border: 1px solid #000; padding: 3px; width: 40%; vertical-align: top;">
                                                <strong>CLIENT & ADDRESS :</strong><br><span style="font-weight: normal; white-space: pre-line;">${data.CLIENT___ADDRESS || ''}</span>
                                            </td>
                                            <td style="border: 1px solid #000; padding: 3px; width: 30%; vertical-align: top;">
                                                <strong>REPORT NO :</strong><br><span style="font-weight: normal;">${data.REPORT_NO || ''}</span>
                                            </td>
                                            <td style="border: 1px solid #000; padding: 3px; width: 30%; vertical-align: top;">
                                                <strong>PAGE :</strong><br><span style="font-weight: normal;">1 OF ${totalPages}</span>
                                            </td>
                                        </tr>
                                        <tr>
                                            <td style="border: 1px solid #000; padding: 3px; vertical-align: top;">
                                                <strong>MSE/REF/NO :</strong><br><span style="font-weight: normal;">${data.REF_NO || ''}</span>
                                            </td>
                                            <td style="border: 1px solid #000; padding: 3px; vertical-align: top;">
                                                <strong>TESTED LOCATION :</strong><br><span style="font-weight: normal;">${data.TESTED_LOCATION || ''}</span>
                                            </td>
                                        </tr>
                                        <tr>
                                            <td style="border: 1px solid #000; padding: 3px; vertical-align: top;">
                                                <strong>PROJECT TITLE :</strong><br><span style="font-weight: normal;">${data.PROJECT_TITLE || ''}</span>
                                            </td>
                                            <td rowspan="2" style="border: 1px solid #000; padding: 3px; vertical-align: top;">
                                                <strong>PROCEDURE / DOC NO :</strong><br><span style="font-weight: normal;">${data.PROCEDURE___DOC_NO || ''}</span>
                                            </td>
                                            <td style="border: 1px solid #000; padding: 3px; vertical-align: top;">
                                                <strong>DATE OF TESTING :</strong><br><span style="font-weight: normal;">${data.DATE_OF_TESTING || ''}</span>
                                            </td>
                                        </tr>
                                        <tr>
                                            <td style="border: 1px solid #000; padding: 3px; vertical-align: top;">
                                                <strong>REQUEST NO :</strong><br><span style="font-weight: normal;">${data.REQUEST_NO || ''}</span>
                                            </td>
                                            <td style="border: 1px solid #000; padding: 3px; vertical-align: top;">
                                                <strong>MATERIAL :</strong><br><span style="font-weight: normal;">${data.MATERIAL || ''}</span>
                                            </td>
                                        </tr>
                                        <tr>
                                            <td style="border: 1px solid #000; padding: 3px; vertical-align: top;">
                                                <strong>WPS NO :</strong><br><span style="font-weight: normal;">${data.WPS_NO || ''}</span>
                                            </td>
                                            <td style="border: 1px solid #000; padding: 3px; vertical-align: top;">
                                                <strong>ACCEPTANCE CRITERIA :</strong><br><span style="font-weight: normal;">${data.ACCEPTANCE_CRITERIA || ''}</span>
                                            </td>
                                            <td style="border: 1px solid #000; padding: 3px; vertical-align: top;">
                                                <strong>THICKNESS :</strong><br><span style="font-weight: normal;">${data.THICKNESS || ''}</span>
                                            </td>
                                        </tr>
                                    </table>

                                    <!-- Table 2: Parameter Fields -->
                                    <table style="width: 100%; border-collapse: collapse; font-family: 'Source Sans 3', sans-serif; font-size: 7.5pt; border: 1px solid #000; text-transform: uppercase; margin-bottom: 5px;">
                                        <tr>
                                            <td style="border: 1px solid #000; padding: 3px; width: 50%;">
                                                <strong>Evaluation Level :</strong> <span style="font-weight: normal;">${data.EVALUATION_LEVEL || ''}</span>
                                            </td>
                                            <td style="border: 1px solid #000; padding: 3px; width: 50%;">
                                                <strong>Recording Level :</strong> <span style="font-weight: normal;">${data.RECORDING_LEVEL || ''}</span>
                                            </td>
                                        </tr>
                                        <tr>
                                            <td style="border: 1px solid #000; padding: 3px;">
                                                <strong>WELD TYPE /WELDING PROCESS :</strong> <span style="font-weight: normal;">${data.WELD_TYPE___WELDING_PROCESS || ''}</span>
                                            </td>
                                            <td style="border: 1px solid #000; padding: 3px;">
                                                <strong>SURFACE CONDITION :</strong> <span style="font-weight: normal;">${data.SURFACE_CONDITION || ''}</span>
                                            </td>
                                        </tr>
                                        <tr>
                                            <td style="border: 1px solid #000; padding: 3px;">
                                                <strong>COUPLANT USED :</strong> <span style="font-weight: normal;">${data.COUPLANT_USED || ''}</span>
                                            </td>
                                            <td style="border: 1px solid #000; padding: 3px;">
                                                <strong>POST CLEANING METHOD :</strong> <span style="font-weight: normal;">${data.POST_CLEANING_METHOD || ''}</span>
                                            </td>
                                        </tr>
                                        <tr>
                                            <td style="border: 1px solid #000; padding: 3px;">
                                                <strong>FLAW DETECTOR :</strong> <span style="font-weight: normal;">${data.FLAW_DETECTOR || ''}</span>
                                            </td>
                                            <td style="border: 1px solid #000; padding: 3px;">
                                                <strong>SERIAL No :</strong> <span style="font-weight: normal;">${data.SERIAL_NO || ''}</span>
                                            </td>
                                        </tr>
                                    </table>

                                    <!-- Table 3: PROBES USED -->
                                    <table style="width: 100%; border-collapse: collapse; font-family: 'Source Sans 3', sans-serif; font-size: 7.5pt; border: 1px solid #000; text-transform: uppercase; text-align: center; margin-bottom: 5px;">
                                        <thead>
                                            <tr style="font-weight: bold; background: #fafafa;">
                                                <td colspan="5" style="border: 1px solid #000; padding: 2px;">PROBES USED</td>
                                                <td colspan="3" style="border: 1px solid #000; padding: 2px;">SENSITIVITY (dB)</td>
                                                <td rowspan="2" style="border: 1px solid #000; padding: 2px; vertical-align: middle; width: 12%;">TEST RANGE<br>(mm)</td>
                                            </tr>
                                            <tr style="font-weight: bold; background: #fafafa; font-size: 7pt;">
                                                <td style="border: 1px solid #000; padding: 2px; width: 11%;">SIZE</td>
                                                <td style="border: 1px solid #000; padding: 2px; width: 11%;">ANGLE</td>
                                                <td style="border: 1px solid #000; padding: 2px; width: 11%;">FREQ</td>
                                                <td style="border: 1px solid #000; padding: 2px; width: 11%;">TYPE</td>
                                                <td style="border: 1px solid #000; padding: 2px; width: 11%;">Serial No.</td>
                                                <td style="border: 1px solid #000; padding: 2px; width: 11%;">PRIMARY*</td>
                                                <td style="border: 1px solid #000; padding: 2px; width: 11%;">SCAN</td>
                                                <td style="border: 1px solid #000; padding: 2px; width: 11%;">FINAL</td>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            ${[1, 2, 3].map(rowNum => `
                                                <tr style="height: 18px;">
                                                    <td style="border: 1px solid #000; padding: 2px; font-weight: normal;">${data['PROBE_SIZE_' + rowNum] || ''}</td>
                                                    <td style="border: 1px solid #000; padding: 2px; font-weight: normal;">${data['PROBE_ANGLE_' + rowNum] || ''}</td>
                                                    <td style="border: 1px solid #000; padding: 2px; font-weight: normal;">${data['PROBE_FREQ_' + rowNum] || ''}</td>
                                                    <td style="border: 1px solid #000; padding: 2px; font-weight: normal;">${data['PROBE_TYPE_' + rowNum] || ''}</td>
                                                    <td style="border: 1px solid #000; padding: 2px; font-weight: normal;">${data['PROBE_SERIAL_' + rowNum] || ''}</td>
                                                    <td style="border: 1px solid #000; padding: 2px; font-weight: normal;">${data['PROBE_PRIMARY_' + rowNum] || ''}</td>
                                                    <td style="border: 1px solid #000; padding: 2px; font-weight: normal;">${data['PROBE_SCAN_' + rowNum] || ''}</td>
                                                    <td style="border: 1px solid #000; padding: 2px; font-weight: normal;">${data['PROBE_FINAL_' + rowNum] || ''}</td>
                                                    <td style="border: 1px solid #000; padding: 2px; font-weight: normal;">${data['PROBE_RANGE_' + rowNum] || ''}</td>
                                                </tr>
                                            `).join('')}
                                        </tbody>
                                    </table>

                                    <!-- Table 4: Bottom Sensitivity & Cables -->
                                    <div style="border: 1px solid #000; border-bottom: none; font-family: 'Source Sans 3', sans-serif; font-size: 7.5pt; padding: 3px; text-transform: uppercase;">
                                        <strong>Sensitivity :</strong> <span style="font-weight: normal;">${data.SENSITIVITY_VAL || ''}</span>
                                    </div>
                                    <table style="width: 100%; border-collapse: collapse; font-family: 'Source Sans 3', sans-serif; font-size: 7.5pt; border: 1px solid #000; text-transform: uppercase; margin-bottom: 5px;">
                                        <tr>
                                            <td style="border: 1px solid #000; padding: 3px; width: 75%;">
                                                <strong>METHOD OF TESTING :</strong> <span style="font-weight: normal;">${data.METHOD_OF_TESTING || 'Pulse Echo , A - Scan Contact Method'}</span>
                                            </td>
                                            <td rowspan="3" style="border: 1px solid #000; padding: 3px; width: 25%; vertical-align: top;">
                                                <strong>SENSITIVITY :</strong><br><span style="font-weight: normal;">${data.SENSITIVITY || ''}</span>
                                            </td>
                                        </tr>
                                        <tr>
                                            <td style="border: 1px solid #000; padding: 3px;">
                                                <strong>CALIBRATION BLOCK :</strong> <span style="font-weight: normal;">${data.CALIBRATION_BLOCK || ''}</span>
                                            </td>
                                        </tr>
                                        <tr>
                                            <td style="border: 1px solid #000; padding: 3px;">
                                                <strong>SEARCH UNIT CABLE USED (TYPE & LENGTH) :</strong> <span style="font-weight: normal;">${data.SEARCH_UNIT_CABLE_USED__TYPE___LENGTH_ || 'Lemo to Mini Lemo & 2 Mtr'}</span>
                                            </td>
                                        </tr>
                                    </table>

                                    <!-- Table 5: UT WAS CARRIED OUT ON -->
                                    <table style="width: 100%; border-collapse: collapse; font-family: 'Source Sans 3', sans-serif; font-size: 8pt; border: 1px solid #000; text-transform: uppercase; margin-bottom: 10px;">
                                        <tr>
                                            <td style="border: 1px solid #000; padding: 5px; text-align: center; font-weight: bold; background: #fafafa;">
                                                UT WAS CARRIED OUT ON : <span style="font-weight: normal; text-decoration: underline;">${data.UT_WAS_CARRIED_OUT_ON || 'COMPLETE JOINT PENETRATION'}</span>
                                            </td>
                                        </tr>
                                    </table>

                                    <div style="font-family: 'Source Sans 3', sans-serif; font-size: 8pt; font-weight: bold; text-align: center; margin: 5px 0; text-transform: uppercase;">
                                        For more details please refer to the attached pages & drawing sheet
                                    </div>

                                    ${sharedSignatures}
                                </div>
                            </div>
                            ${sharedTerms}
                        </div>
                    `;
                } else {
                    fullHtml += `
                        <div class="preview-page" style="border: none; border-top: 1px solid #000;">
                            ${getLogoHtml()}
                            <div style="border: 1.5px solid #000; padding: 0; flex: 1; display: flex; flex-direction: column;">
                                ${getPageInfoHtml(1, totalPages)}
                                <h2 style="text-align: center; text-decoration: underline; margin: 5px 0; font-family: 'Source Sans 3', sans-serif; font-size: 13pt; font-weight: bold; text-transform: uppercase;">${title}</h2>

                                <div style="font-family: 'Source Sans 3', sans-serif; font-size: 8pt; flex: 1; display: flex; flex-direction: column;">
                                    ${getFieldsHtml(config.fields)}
                                    <div style="border-top: 2px solid #000; margin: 5px 0;"></div>
                                    ${getTextareasHtml(config.textareas)}
                                    ${sharedSignatures}
                                </div>
                            </div>
                            ${sharedTerms}
                        </div>
                    `;
                }

                // DATA PAGES (PAGE 2 ONWARDS)
                if (this.state.excelHtmlPages && this.state.excelHtmlPages.length > 0) {
                    this.state.excelHtmlPages.forEach((htmlString, chunkIdx) => {
                        const pageNum = 2 + chunkIdx;

                        // Generate table headers just like normal pages
                        const flatCols = this.getFlatColumns();
                        const knownWeights = {
                            'S/N': 2, 'TAID NO.': 5, 'LINE NO.': 5, 'JOINT NO': 4,
                            'SIZE': 3, 'SCH (THK)': 4, 'WELDING PROCESS': 5,
                            'WPS NO': 4, 'WELD TYPE': 4, "MAT'L": 4,
                            'DISTANCE FROM REFERENCE POINT(MM)': 7, 'TYPE OF INDICATION': 6,
                            'RESULT': 4, 'REMARKS': 8, 'ROOT': 4, 'CAPPING': 4
                        };
                        const defaultWeight = 4;
                        let totalWidthPx = 0;
                        this.state.customHeaders.forEach(h => {
                            if (h.type === 'normal') {
                                const w = parseInt(h.width) || (knownWeights[h.text] * 10) || (defaultWeight * 10);
                                totalWidthPx += w;
                            } else {
                                h.subColumns.forEach((sub, j) => {
                                    const w = parseInt(h.subWidths && h.subWidths[j]) || (knownWeights[sub] * 10) || (defaultWeight * 10);
                                    totalWidthPx += w;
                                });
                            }
                        });

                        let theadHtml = `<table style="font-size: 5.5pt; width: 100%; table-layout: fixed; border-collapse: collapse; font-family: 'Source Sans 3', sans-serif; text-transform: uppercase; background: #fff; color: #000; border-bottom: 1px solid #000;">
                            <style>
                                .preview-page table { table-layout: fixed; width: 100%; }
                                .preview-page th { white-space: normal !important; word-wrap: break-word !important; overflow-wrap: break-word !important; word-break: break-word !important; }
                                .preview-page th { background: #fff !important; color: #000 !important; border: 1px solid #000 !important; }
                            </style>
                            <thead>
                                ${(() => {
                                const hasGroup = this.state.customHeaders.some(h => h.type === 'group');
                                let tr1 = `<tr style="font-size: 5.5pt;">`;
                                let tr2 = `<tr style="font-size: 5.5pt;">`;
                                this.state.customHeaders.forEach(h => {
                                    if (h.type === 'normal') {
                                        const w = parseInt(h.width) || (knownWeights[h.text] * 10) || (defaultWeight * 10);
                                        const pct = ((w / totalWidthPx) * 100).toFixed(2);
                                        tr1 += `<th ${hasGroup ? 'rowspan="2"' : ''} style="width: ${pct}%; border: 1px solid #000; padding: 2px;">${h.text}</th>`;
                                    } else {
                                        let groupW = 0;
                                        h.subColumns.forEach((sub, j) => {
                                            groupW += parseInt(h.subWidths && h.subWidths[j]) || (knownWeights[sub] * 10) || (defaultWeight * 10);
                                        });
                                        const groupPct = ((groupW / totalWidthPx) * 100).toFixed(2);
                                        tr1 += `<th colspan="${h.subColumns.length}" style="width: ${groupPct}%; border: 1px solid #000; padding: 2px;">${h.text}</th>`;
                                        h.subColumns.forEach((sub, j) => {
                                            const w = parseInt(h.subWidths && h.subWidths[j]) || (knownWeights[sub] * 10) || (defaultWeight * 10);
                                            const pct = ((w / totalWidthPx) * 100).toFixed(2);
                                            tr2 += `<th style="width: ${pct}%; border: 1px solid #000; padding: 2px;">${sub}</th>`;
                                        });
                                    }
                                });
                                tr1 += `</tr>`;
                                if (hasGroup) tr2 += `</tr>`;
                                return tr1 + (hasGroup ? tr2 : '');
                            })()}
                            </thead>
                        </table>`;

                        fullHtml += `
                            <div class="preview-page" style="border: none; border-top: 1px solid #000;">
                                ${getLogoHtml()}
                                <div style="border: 1.5px solid #000; padding: 0; flex: 1; display: flex; flex-direction: column;">
                                    ${getSecondaryPageHeader(pageNum, totalPages)}
                                    <div class="excel-embed-container" style="flex: 1; padding: 2px; overflow: hidden; display: flex; justify-content: center; align-items: start; background: white;">
                                        ${htmlString}
                                    </div>
                                    ${sharedSignatures}
                                </div>
                                ${sharedTerms}
                            </div>
                        `;
                    });
                } else {
                    tableChunks.forEach((chunk, chunkIdx) => {
                        if (this.state.dept === 'PMI' && chunkIdx === 0) {
                            // Skip rendering tableChunks[0] as a standalone page since it's on Page 1
                            return;
                        }

                        const pageNum = this.state.dept === 'PMI' ? (1 + chunkIdx) : (2 + chunkIdx);

                        fullHtml += `
                        <div class="preview-page" style="border: none; border-top: 1px solid #000;">
                            ${getLogoHtml()}
                            <div style="border: 1.5px solid #000; padding: 0; flex: 1; display: flex; flex-direction: column;">
                                ${getSecondaryPageHeader(pageNum, totalPages)}
                                ${getTableHtml(chunk)}
                                ${sharedSignatures}
                            </div>
                            ${sharedTerms}
                        </div>
                        `;
                    });
                }

                // IMAGE PAGES
                if (numImagePages > 0) {
                    for (let p = 0; p < numImagePages; p++) {
                        const pageImages = activeImages.slice(p * imagesPerPage, (p + 1) * imagesPerPage);
                        const imgPageNum = numDataPages + 1 + p;

                        fullHtml += `
                            <div class="preview-page" style="border: none; border-top: 1px solid #000;">
                                ${getLogoHtml()}
                                <div style="border: 1.5px solid #000; padding: 0; flex: 1; display: flex; flex-direction: column;">
                                    ${getSecondaryPageHeader(imgPageNum, totalPages)}
                                    <div style="flex: 1; min-height: 0; display: grid; grid-template-columns: repeat(${this.state.grid.cols}, 1fr); grid-template-rows: repeat(${this.state.grid.rows}, 1fr); gap: 10px; padding: 10px; box-sizing: border-box;">
                                        ${pageImages.map(img => `
                                            <div style="border: 1px solid #ccc; padding: 3px; text-align: center; background: #fafafa; display: flex; flex-direction: column; justify-content: space-between; height: 100%; box-sizing: border-box; min-height: 0;">
                                                <div style="flex: 1; min-height: 0; display: flex; align-items: center; justify-content: center; overflow: hidden;">
                                                    <img src="${img.src}" style="max-width: 100%; max-height: 100%; object-fit: contain; border: 1px solid #ddd;">
                                                </div>
                                                <div style="font-size: 8pt; font-weight: bold; margin-top: 3px; text-transform: uppercase; color: #444; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">${img.caption || ''}</div>
                                            </div>
                                        `).join('')}
                                        <!-- Fill empty slots to maintain grid layout structure -->
                                        ${Array.from({ length: imagesPerPage - pageImages.length }).map(() => `
                                            <div style="visibility: hidden; border: 1px solid transparent; padding: 3px; height: 100%; box-sizing: border-box;"></div>
                                        `).join('')}
                                    </div>
                                    ${sharedSignatures}
                                </div>
                                ${sharedTerms}
                            </div>
                        `;
                    }
                }

                container.innerHTML = fullHtml;
            },

            /** DATA PERSISTENCE & SYNC */


            showToast(msg) {
                const t = document.getElementById('toast');
                t.innerText = msg;
                t.style.display = 'block';
                setTimeout(() => t.style.display = 'none', 5000); // Increased to 5s
            },

            showLoader(show, msg = "SAVING REPORT... PLEASE WAIT") {
                const loader = document.getElementById('loader');
                if (show) {
                    const msgEl = loader.querySelector('div:nth-child(2)');
                    if (msgEl) msgEl.innerText = msg;
                    loader.style.display = 'flex';
                } else {
                    loader.style.display = 'none';
                }
            },

            /** BACKEND SYNC (MOCK/REAL) */
            async loadReportByInfo() {
                const client = document.getElementById('load-client').value.trim();
                const dateRaw = document.getElementById('load-date').value;
                const reportNo = document.getElementById('load-report-no').value.trim();

                if (!client || !dateRaw) return alert("Please enter Client Name and Date");

                this.showLoader(true);
                try {
                    const result = await this.callApi({
                        action: 'findReport',
                        dept: this.state.dept,
                        client: client,
                        date: dateRaw,
                        reportNo: reportNo
                    });

                    if (result.status === "success") {
                        this.applyLoadedReport(result);
                        alert(`Report "${result.reportNo}" loaded successfully!`);
                    } else {
                        throw new Error(result.message || "Report not found");
                    }
                } catch (err) {
                    alert("Error loading report: " + err.message);
                } finally {
                    this.showLoader(false);
                }
            },



            applyLoadedReport(result) {
                // Set department first so headers are initialized
                if (result.dept) {
                    const normalizedDept = result.dept.trim();
                    let targetDept = null;
                    if (CONFIG.departments[normalizedDept]) {
                        targetDept = normalizedDept;
                    } else {
                        targetDept = Object.keys(CONFIG.departments).find(k => k.toLowerCase() === normalizedDept.toLowerCase());
                    }

                    if (targetDept) {
                        this.state.dept = targetDept;
                        // IMPORTANT: Initialize headers for the department
                        const config = CONFIG.departments[targetDept];
                        if (config && config.customHeaders) {
                            this.state.customHeaders = JSON.parse(JSON.stringify(config.customHeaders));
                        }
                    }
                }

                // Map result back to state
                this.state.reportData = result.reportData || {};
                this.state.client = this.state.reportData.CLIENT || "";
                this.state.date = this.state.reportData.DATE || "";
                this.state.folderId = result.folderId || null;
                this.state.folderUrl = result.folderUrl || "";
                this.state.reportNo = result.reportNo || null;

                // Ensure CREATED_DATE is preserved, fallback to saved DATE if missing
                if (!this.state.reportData.CREATED_DATE && this.state.date) {
                    this.state.reportData.CREATED_DATE = this.state.date;
                }

                // Map table data back to col_N format using the department's columns
                const flatCols = this.getFlatColumns();
                this.state.tableData = (result.tableData || []).map(row => {
                    const newRow = {};
                    flatCols.forEach((colName, idx) => {
                        newRow['col_' + idx] = row[colName] || '';
                    });
                    return newRow;
                });
                // Restore Grid Layout if available
                if (result.reportData && result.reportData.GRID_ROWS) this.state.grid.rows = parseInt(result.reportData.GRID_ROWS);
                if (result.reportData && result.reportData.GRID_COLS) this.state.grid.cols = parseInt(result.reportData.GRID_COLS);

                // Map signatures back and normalize dates/URLs
                this.state.signatures = result.signatures || {};

                // Sanitize images array to ensure no duplicates and proper indexing
                const rawImages = result.images || [];
                this.state.images = [];
                rawImages.forEach((img, idx) => {
                    if (img) this.state.images[idx] = img;
                });

                Object.keys(this.state.signatures).forEach(sigId => {
                    const s = this.state.signatures[sigId];
                    if (s.date) {
                        try {
                            // If it's already YYYY-MM-DD, keep it. Otherwise try to parse.
                            if (!/^\d{4}-\d{2}-\d{2}$/.test(s.date)) {
                                // Handle DD.MM.YYYY or DD-MM-YYYY or DD/MM/YYYY
                                let cleanDate = s.date.toString().replace(/\./g, '-').replace(/\//g, '-');
                                let parts = cleanDate.split('-');
                                let d;
                                if (parts.length === 3) {
                                    if (parts[0].length === 4) d = new Date(cleanDate); // YYYY-MM-DD
                                    else d = new Date(`${parts[2]}-${parts[1]}-${parts[0]}`); // DD-MM-YYYY -> YYYY-MM-DD
                                } else {
                                    d = new Date(s.date);
                                }

                                if (!isNaN(d.getTime())) {
                                    const year = d.getFullYear();
                                    const month = String(d.getMonth() + 1).padStart(2, '0');
                                    const day = String(d.getDate()).padStart(2, '0');
                                    s.date = `${year}-${month}-${day}`;
                                }
                            }
                        } catch (e) { console.error("Sig Date Error:", e); }
                    }
                });

                // Sync the UI fields for Step 1
                setTimeout(() => {
                    const reportNoInput = document.getElementById('REPORT_NO');
                    if (reportNoInput) {
                        // Only auto-fill from folder name if no manual report number was saved
                        if (!this.state.reportData.REPORT_NO) {
                            const match = (this.state.reportNo || "").match(/\d+/);
                            reportNoInput.value = match ? match[0] : "";
                        } else {
                            reportNoInput.value = this.state.reportData.REPORT_NO;
                        }
                    }
                }, 100);

                this.goToStep(1);
            },

            async saveReport() {
                this.showLoader(true);
                this.showToast("Preparing report data...");

                try {
                    this.captureData();
                    this.updateLoaderStatus("Step 1/3: Preparing Payload...");

                    // 1. Sanitize and prepare images (don't re-compress, they are already compressed)
                    const processedSrcs = new Set();
                    const sanitizedImages = [];
                    this.state.images.forEach((img, idx) => {
                        if (img && img.src) {
                            if (!processedSrcs.has(img.src)) {
                                processedSrcs.add(img.src);
                                sanitizedImages[idx] = img;
                            }
                        }
                    });
                    this.state.images = sanitizedImages;

                    // 2. Prepare signatures and signatureImages
                    const sigRoles = ["Tested_By", "Reviewed_By", "Reviewed_Witness_By_1", "Reviewed_Witness_By_2"];
                    const signatureImages = {};
                    const reportData = {};

                    // Clean keys for reportData
                    for (let k in this.state.reportData) {
                        const cleanKey = k.toUpperCase().replace(/[^A-Z0-9]/g, '_');
                        reportData[cleanKey] = this.state.reportData[k];
                    }
                    reportData.date = this.state.date;
                    reportData.client = this.state.client;
                    reportData.DEPT = this.state.dept;
                    reportData.GRID_ROWS = this.state.grid.rows;
                    reportData.GRID_COLS = this.state.grid.cols;
                    reportData.ORIENTATION = this.state.orientation;

                    CONFIG.signatures.forEach((role, idx) => {
                        const sigId = `sig_${idx}`;
                        const sig = this.state.signatures[sigId] || {};
                        const key = sigRoles[idx];
                        reportData[key + '_NAME'] = sig.name || "";
                        reportData[key + '_LEVEL'] = sig.level || "";
                        if (sig.image) signatureImages[key] = sig.image;
                    });

                    // 3. Prepare table data
                    const flatCols = this.getFlatColumns();
                    const exportTableData = this.state.tableData.map(row => {
                        const newRow = {};
                        flatCols.forEach((c, idx) => {
                            newRow[c] = row['col_' + idx];
                        });
                        return newRow;
                    });

                    // 4. Extract CSS
                    let extractedStyles = "";
                    try {
                        const styleTags = document.querySelectorAll('style');
                        styleTags.forEach(tag => extractedStyles += tag.innerHTML + "\n");
                    } catch (e) { }

                    this.updateLoaderStatus("Step 2/3: Uploading everything in one batch...");
                    this.showToast("Uploading large payload... please stay on this page.");

                    // 5. MASTER SAVE CALL
                    const response = await this.callApi({
                        action: 'masterSave',
                        dept: this.state.dept,
                        client: this.state.client,
                        date: this.state.date,
                        reportNo: this.state.reportNo,
                        tableData: exportTableData,
                        reportData: reportData,
                        signatures: this.state.signatures,
                        images: this.state.images,
                        signatureImages: signatureImages,
                        previewHtml: `<style>\n${extractedStyles}\n</style>\n` + document.getElementById('preview-container').innerHTML
                    });

                    if (response.status === "error") throw new Error(response.message);

                    this.updateLoaderStatus("Step 3/3: Finalizing...");

                    // Update state with returned values
                    this.state.folderId = response.folderId;
                    this.state.reportNo = response.reportNo;

                    this.showLoader(false);

                    // Show success screen
                    this.goToStep(1);
                    document.body.classList.remove('wizard-mode-active');
                    document.getElementById('wizard-container').style.display = 'none';
                    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
                    document.getElementById('screen-success').classList.add('active');

                    document.getElementById('screen-title').innerText = "Report Saved";
                    const searchBar = document.querySelector('.top-bar-search');
                    if (searchBar) searchBar.style.display = 'none';
                    document.querySelectorAll('.sidebar .nav-item').forEach(item => item.classList.remove('active'));

                    document.getElementById('success-path').innerText = `${this.state.dept} > ${this.state.client} > ${this.state.date} > ${this.state.reportNo}`;
                    document.getElementById('drive-link').href = response.folderUrl;
                    document.getElementById('pdf-link').href = response.pdfUrl || "#";
                    document.getElementById('doc-link').href = response.docUrl || "#";
                    document.getElementById('sheet-link').href = response.sheetUrl || "#";

                    // Hide email status display on save since it's not sent automatically anymore
                    const emailStatus = document.getElementById('email-status-container');
                    if (emailStatus) {
                        emailStatus.style.display = 'none';
                    }

                    this.driveClients = {};
                    this.showToast("Report Saved Successfully!");

                    setTimeout(() => {
                        alert("✅ Report Saved Successfully!\n\nAll files (PDF, Google Doc, and Data Sheet) have been generated and saved to Google Drive.");
                    }, 100);

                } catch (err) {
                    console.error("Save Error:", err);
                    this.updateLoaderStatus(`ERROR: ${err.message}`);
                    setTimeout(() => {
                        alert("Error saving: " + err.message);
                        this.showLoader(false);
                    }, 500);
                }
            },

            async sendMailToClient() {
                const clientEmailVal = document.getElementById('CLIENT_EMAIL_ID') ? document.getElementById('CLIENT_EMAIL_ID').value : '';
                if (!clientEmailVal && (!this.state.reportData || !this.state.reportData.CLIENT_EMAIL_ID)) {
                    alert("Please enter a client email ID first (Step 1).");
                    return;
                }

                if (!this.state.folderId) {
                    alert("Please save the report to Google Drive using the 'SAVE TO DRIVE & DOC' button first before sending the email, so that the client can view it on the portal.");
                    return;
                }

                this.showLoader(true, "SENDING EMAIL TO CLIENT... PLEASE WAIT");
                try {
                    this.captureData();

                    const response = await this.callApi({
                        action: 'sendClientEmail',
                        dept: this.state.dept,
                        client: this.state.client,
                        date: this.state.date,
                        reportNo: this.state.reportNo,
                        folderId: this.state.folderId,
                        reportData: {
                            CLIENT_EMAIL_ID: clientEmailVal || this.state.reportData.CLIENT_EMAIL_ID
                        }
                    });

                    this.showLoader(false);
                    const emailStatus = document.getElementById('email-status-container');

                    if (response.status === "success") {
                        if (emailStatus) {
                            emailStatus.style.display = 'block';
                            emailStatus.style.background = '#e8f5e9';
                            emailStatus.style.color = '#2e7d32';
                            emailStatus.style.border = '1px solid #c8e6c9';
                            emailStatus.innerHTML = `✉️ Portal credentials email sent to client successfully at: <strong>${response.clientEmail || 'registered address'}</strong>`;
                        }
                        this.showToast("Email sent successfully!");
                        setTimeout(() => {
                            alert(`✉️ Portal credentials email sent to client successfully at: ${response.clientEmail}`);
                        }, 100);
                    } else {
                        if (emailStatus) {
                            emailStatus.style.display = 'block';
                            emailStatus.style.background = '#ffebee';
                            emailStatus.style.color = '#c62828';
                            emailStatus.style.border = '1px solid #ffcdd2';
                            emailStatus.innerHTML = `⚠️ Email credentials NOT sent:<br><span style="font-size:0.85rem; font-weight:normal;">${response.message || 'Error occurred'}</span>`;
                        }
                        this.showToast("Email failed to send.");
                        setTimeout(() => {
                            alert(`⚠️ Email credentials NOT sent: ${response.message || 'Error occurred'}`);
                        }, 100);
                    }
                } catch (err) {
                    console.error("Email Error:", err);
                    this.showLoader(false);
                    alert("Error sending email: " + err.message);
                }
            },

            updateLoaderStatus(msg) {
                const loader = document.getElementById('loader');
                if (loader) {
                    const statusEl = loader.querySelector('div:last-child');
                    if (statusEl) statusEl.innerText = msg.toUpperCase();
                }
            },

            /**
             * callApi - Hybrid Edition
             * Tries standard fetch first (fastest). If it fails due to security/ITP (common on iOS),
             * it automatically falls back to the robust Iframe Bridge.
             */
            async callApi(data, retryCount = 1) {
                console.log(`[API Call] Action: ${data.action}`, data);

                try {
                    // 1. Try standard fetch first
                    const params = new URLSearchParams();
                    params.append('payload', JSON.stringify(data));

                    const response = await fetch(this.SCRIPT_URL, {
                        method: 'POST',
                        body: params,
                        mode: 'cors'
                    });

                    if (response.ok) {
                        const result = await response.json();
                        if (result.status === "error") throw new Error(result.message);
                        return result;
                    }
                    throw new Error(`HTTP ${response.status}`);

                } catch (err) {
                    // 2. If it's a security/ITP block (TypeError or "Load failed"), use the Iframe Bridge
                    const isSecurityBlock = err.name === 'TypeError' || err.message === 'Load failed' || err.message.includes('fetch');

                    if (isSecurityBlock) {
                        console.warn(`[API] Fetch blocked by browser security. Falling back to Iframe Bridge for: ${data.action}`);
                        return this.callApiIframe(data);
                    }

                    // 3. Retry for other types of errors
                    if (retryCount > 0) {
                        console.warn(`[API] Retrying ${data.action}...`);
                        await new Promise(r => setTimeout(r, 1000));
                        return this.callApi(data, retryCount - 1);
                    }

                    throw err;
                }
            },

            /**
             * callApiIframe - The ultimate fix for iOS/Safari ITP blocks.
             */
            async callApiIframe(data) {
                data.useIframe = true;

                return new Promise((resolve, reject) => {
                    const requestId = 'gas_req_' + Date.now();
                    const timeout = setTimeout(() => {
                        window.removeEventListener('message', messageHandler);
                        cleanup();
                        reject(new Error("Request timed out. Large reports with many images or complex data may take longer. We have optimized the upload speed, but please ensure you have a stable connection and try again."));
                    }, 1200000); // 20 minutes (1200s)

                    const messageHandler = (event) => {
                        if (event.data && event.data.type === 'GAS_RESPONSE') {
                            clearTimeout(timeout);
                            window.removeEventListener('message', messageHandler);
                            cleanup();
                            const result = event.data.data;
                            if (result.status === "error") reject(new Error(result.message));
                            else resolve(result);
                        }
                    };

                    window.addEventListener('message', messageHandler);

                    const iframe = document.createElement('iframe');
                    iframe.name = requestId;
                    iframe.style.display = 'none';
                    document.body.appendChild(iframe);

                    const form = document.createElement('form');
                    form.method = 'POST';
                    form.action = this.SCRIPT_URL;
                    form.target = requestId;
                    form.style.display = 'none';

                    const input = document.createElement('input');
                    input.type = 'hidden';
                    input.name = 'payload';
                    input.value = JSON.stringify(data);
                    form.appendChild(input);

                    document.body.appendChild(form);

                    const cleanup = () => {
                        setTimeout(() => {
                            if (form.parentNode) document.body.removeChild(form);
                            if (iframe.parentNode) document.body.removeChild(iframe);
                        }, 2000);
                    };

                    form.submit();
                });
            },

            async loadDashboardData() {
                const tbody = document.getElementById('reports-list-tbody');
                try {
                    const result = await this.callApi({
                        action: 'getAllReports',
                        clientFilter: this.state.clientFilter || ''
                    });
                    if (result.status === "success") {
                        this.state.reports = result.reports || [];
                        this.renderDashboard();
                    } else {
                        tbody.innerHTML = `
                            <tr>
                                <td colspan="6" style="padding: 20px; text-align: center; color: var(--accent-red); border: none;">
                                    Failed to load reports: ${result.message || "Unknown error"}
                                </td>
                            </tr>
                        `;
                    }
                } catch (err) {
                    console.error("Dashboard Load Error:", err);
                    tbody.innerHTML = `
                        <tr>
                            <td colspan="6" style="padding: 20px; text-align: center; color: var(--accent-red); border: none;">
                                Error connecting to backend. Please check network.
                            </td>
                        </tr>
                    `;
                }
            },

            renderDashboard() {
                const reports = this.state.reports || [];

                this.populateFilterDropdowns(reports);
                this.applyFilters();
            },

            populateFilterDropdowns(reports) {
                const clientSelect = document.getElementById('filter-client');
                const monthSelect = document.getElementById('filter-month');

                const currentClientVal = clientSelect.value;
                const currentMonthVal = monthSelect.value;

                const clients = [...new Set(reports.map(r => r.client).filter(Boolean))].sort();
                clientSelect.innerHTML = '<option value="All">All Clients</option>' +
                    clients.map(c => `<option value="${c}">${c}</option>`).join('');
                if (clients.includes(currentClientVal)) clientSelect.value = currentClientVal;

                const months = [...new Set(reports.map(r => {
                    const dateStr = r.date;
                    if (!dateStr) return "";
                    const parts = dateStr.split('.');
                    if (parts.length === 3) {
                        const monthIndex = parseInt(parts[1]) - 1;
                        const year = parts[2];
                        const monthName = new Date(2000, monthIndex).toLocaleString('default', { month: 'long' });
                        return `${monthName} ${year}`;
                    }
                    return "";
                }).filter(Boolean))];

                monthSelect.innerHTML = '<option value="All">All Months</option>' +
                    months.map(m => `<option value="${m}">${m}</option>`).join('');
                if (months.includes(currentMonthVal)) monthSelect.value = currentMonthVal;
            },

            applyFilters() {
                const dept = document.getElementById('filter-dept').value;
                const client = document.getElementById('filter-client').value;
                const month = document.getElementById('filter-month').value;
                const dateVal = document.getElementById('filter-date').value;
                const status = document.getElementById('filter-status').value;
                const search = document.getElementById('dashboard-search').value.toLowerCase().trim();

                const reports = this.state.reports || [];
                const tbody = document.getElementById('reports-list-tbody');

                const filtered = reports.filter(r => {
                    if (dept !== "All" && r.dept !== dept) return false;
                    if (client !== "All" && r.client !== client) return false;

                    if (status !== "All") {
                        const rStatus = r.status || "Pending";
                        const isSentMatch = (status.toLowerCase() === "sent" && (rStatus.toLowerCase() === "sent" || rStatus.toLowerCase() === "send"));
                        if (rStatus.toLowerCase() !== status.toLowerCase() && !isSentMatch) {
                            return false;
                        }
                    }

                    if (month !== "All") {
                        const parts = (r.date || "").split('.');
                        if (parts.length === 3) {
                            const monthIndex = parseInt(parts[1]) - 1;
                            const year = parts[2];
                            const monthName = new Date(2000, monthIndex).toLocaleString('default', { month: 'long' });
                            if (`${monthName} ${year}` !== month) return false;
                        } else {
                            return false;
                        }
                    }

                    if (dateVal) {
                        const parts = (r.date || "").split('.');
                        if (parts.length === 3) {
                            const formattedReportDate = `${parts[2]}-${parts[1]}-${parts[0]}`;
                            if (formattedReportDate !== dateVal) return false;
                        } else {
                            return false;
                        }
                    }

                    if (search) {
                        const rNo = (r.reportNo || "").toLowerCase();
                        const clientName = (r.client || "").toLowerCase();
                        const refNo = (r.refNo || "").toLowerCase();
                        const subject = `${r.dept} ${rNo}`.toLowerCase();
                        if (!clientName.includes(search) && !rNo.includes(search) && !refNo.includes(search) && !subject.includes(search)) {
                            return false;
                        }
                    }

                    return true;
                });

                // Update KPI counts based on the filtered reports
                let totalCount = filtered.length;
                let approvedCount = filtered.filter(r => (r.status || "").toLowerCase() === "approved").length;
                let pendingCount = filtered.filter(r => (r.status || "").toLowerCase() === "pending" || !(r.status)).length;
                let sentCount = filtered.filter(r => (r.status || "").toLowerCase() === "sent" || (r.status || "").toLowerCase() === "send").length;

                document.getElementById('stat-total').innerText = totalCount;
                document.getElementById('stat-approved').innerText = approvedCount;
                document.getElementById('stat-pending').innerText = pendingCount;
                document.getElementById('stat-sent').innerText = sentCount;

                // Render charts based on the filtered reports
                this.renderCharts(filtered);


                if (filtered.length === 0) {
                    tbody.innerHTML = `
                        <tr>
                            <td colspan="6" style="padding: 30px; text-align: center; color: var(--text-muted); border: none;">
                                No reports found matching the selected filters.
                            </td>
                        </tr>
                    `;
                    return;
                }

                filtered.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));

                tbody.innerHTML = filtered.map(r => {
                    const status = r.status || "Pending";
                    const statusClass = `status-${status.toLowerCase()}`;
                    const formattedDate = r.timestamp ? new Date(r.timestamp).toLocaleString() : r.date;

                    return `
                        <tr class="reports-table-row">
                            <td class="reports-table-cell" style="font-weight: bold; color: var(--primary-navy);">${r.refNo || r.reportNo || "N/A"}</td>
                            <td class="reports-table-cell">${r.client}</td>
                            <td class="reports-table-cell" style="font-weight: 600;">
                                <span style="background: rgba(0, 51, 102, 0.1); padding: 4px 8px; border-radius: 4px; font-size: 0.8rem; margin-right: 5px; color: var(--primary-navy);">${r.dept}</span>
                                ${r.reportNo}
                            </td>
                            <td class="reports-table-cell">${formattedDate}</td>
                            <td class="reports-table-cell" style="text-align: center;">
                                ${this.isClientRole() ? `
                                    <span class="status-badge ${statusClass}">${status}</span>
                                ` : `
                                    <select class="status-badge ${statusClass}" onchange="app.changeReportStatus('${r.folderId}', this.value, this)">
                                        <option value="Pending" ${status === "Pending" ? "selected" : ""}>Pending</option>
                                        <option value="Sent" ${status === "Sent" || status === "Send" ? "selected" : ""}>Sent</option>
                                        <option value="Approved" ${status === "Approved" ? "selected" : ""}>Approved</option>
                                    </select>
                                `}
                            </td>
                            <td class="reports-table-cell" style="text-align: center;">
                                <div style="display: flex; gap: 4px; justify-content: center; align-items: center; flex-wrap: nowrap;">
                                    <button class="dashboard-action-btn" title="Open PDF View" onclick="window.open('${r.pdfUrl}', '_blank')">
                                        <i class="fas fa-file-pdf" style="color: var(--accent-red);"></i>
                                    </button>
                                    ${this.isClientRole() ? '' : `
                                    <button class="dashboard-action-btn" title="Open Google Doc" onclick="window.open('${r.docUrl}', '_blank')">
                                        <i class="fas fa-file-word" style="color: #2b579a;"></i>
                                    </button>
                                    <button class="dashboard-action-btn" title="Open Spreadsheet" onclick="window.open('${r.sheetUrl}', '_blank')">
                                        <i class="fas fa-file-excel" style="color: #0f9d58;"></i>
                                    </button>
                                    `}
                                    <button class="dashboard-action-btn" title="${this.isClientRole() ? 'Open & Sign Report' : 'Edit Report'}" onclick="app.editReport('${r.folderId}', '${r.docUrl}')">
                                        <i class="fas ${this.isClientRole() ? 'fa-signature' : 'fa-edit'}"></i>
                                    </button>
                                    ${this.isClientRole() ? '' : `
                                    <button class="dashboard-action-btn delete" title="Delete Report" onclick="app.deleteReport('${r.folderId}')">
                                        <i class="fas fa-trash-alt"></i>
                                    </button>
                                    `}
                                </div>
                            </td>
                        </tr>
                    `;
                }).join('');
            },

            resetFilters() {
                document.getElementById('filter-dept').value = "All";
                document.getElementById('filter-client').value = "All";
                document.getElementById('filter-month').value = "All";
                document.getElementById('filter-date').value = "";
                document.getElementById('filter-status').value = "All";
                this.state.statusFilter = "All";
                document.getElementById('dashboard-search').value = "";
                this.applyFilters();
            },

            setQuickFilterStatus(status) {
                this.state.statusFilter = status;
                const statusSelect = document.getElementById('filter-status');
                if (statusSelect) {
                    statusSelect.value = status;
                }
                this.applyFilters();
            },

            renderCharts(reportsToRender) {
                const reports = reportsToRender || this.state.reports || [];
                const total = reports.length;

                let approved = reports.filter(r => (r.status || "").toLowerCase() === "approved").length;
                let pending = reports.filter(r => (r.status || "").toLowerCase() === "pending" || !(r.status)).length;
                let sent = reports.filter(r => (r.status || "").toLowerCase() === "sent" || (r.status || "").toLowerCase() === "send").length;

                const totalCountEl = document.getElementById('donut-total-count');
                if (totalCountEl) totalCountEl.textContent = total;

                const segmentsGroup = document.getElementById('donut-segments');
                const legendContainer = document.getElementById('donut-legend-container');

                if (segmentsGroup && legendContainer) {
                    segmentsGroup.innerHTML = '';
                    legendContainer.innerHTML = '';

                    const statusData = [
                        { label: 'Approved', count: approved, color: '#22c55e' },
                        { label: 'Sent', count: sent, color: '#3b82f6' },
                        { label: 'Pending', count: pending, color: '#f59e0b' }
                    ];

                    let cumulativeOffset = 0;
                    const circumference = 219.91; // 2 * pi * 35

                    statusData.forEach(item => {
                        const percent = total > 0 ? (item.count / total) * 100 : 0;
                        const strokeLength = (item.count / (total || 1)) * circumference;
                        const strokeGap = circumference - strokeLength;
                        const strokeOffset = circumference - cumulativeOffset + 55; // offset to start from 12 o'clock

                        if (item.count > 0) {
                            const circle = document.createElementNS("http://www.w3.org/2000/svg", "circle");
                            circle.setAttribute("cx", "50");
                            circle.setAttribute("cy", "50");
                            circle.setAttribute("r", "35");
                            circle.setAttribute("fill", "transparent");
                            circle.setAttribute("stroke", item.color);
                            circle.setAttribute("stroke-width", "10");
                            circle.setAttribute("stroke-dasharray", `${strokeLength} ${strokeGap}`);
                            circle.setAttribute("stroke-dashoffset", strokeOffset);
                            circle.setAttribute("class", "donut-segment");
                            segmentsGroup.appendChild(circle);

                            cumulativeOffset += strokeLength;
                        }

                        // Add Legend Item
                        const legendItem = document.createElement('div');
                        legendItem.className = 'legend-item';
                        legendItem.innerHTML = `
                            <div class="legend-color-dot" style="background-color: ${item.color};"></div>
                            <span class="legend-text">${item.label}: <strong>${item.count}</strong> (${percent.toFixed(0)}%)</span>
                        `;
                        legendItem.onclick = () => app.setQuickFilterStatus(item.label);
                        legendContainer.appendChild(legendItem);
                    });
                }

                const deptContainer = document.getElementById('dept-breakdown-bars');
                if (deptContainer) {
                    deptContainer.innerHTML = '';
                    const depts = ["PT", "HT", "MPT", "PMI", "UTG", "UT"];
                    const deptLabels = {
                        PT: "PT - Liquid Penetrant",
                        HT: "HT - Hardness Test",
                        MPT: "MPT - Magnetic Particle",
                        PMI: "PMI - Positive Material",
                        UTG: "UTG - Thickness Gauging",
                        UT: "UT - Ultrasonic Testing"
                    };
                    const deptColors = {
                        PT: "#10b981",
                        HT: "#8b5cf6",
                        MPT: "#ec4899",
                        PMI: "#3b82f6",
                        UTG: "#f59e0b",
                        UT: "#06b6d4"
                    };

                    const deptCounts = {};
                    depts.forEach(d => deptCounts[d] = 0);
                    reports.forEach(r => {
                        if (deptCounts[r.dept] !== undefined) {
                            deptCounts[r.dept]++;
                        }
                    });

                    const maxCount = Math.max(...Object.values(deptCounts), 1);

                    depts.forEach(d => {
                        const count = deptCounts[d];
                        const widthPct = (count / maxCount) * 100;
                        const barColor = deptColors[d] || '#64748b';

                        const barRow = document.createElement('div');
                        barRow.className = 'dept-bar-row';
                        barRow.innerHTML = `
                            <div class="dept-bar-label-container">
                                <span class="dept-bar-name">${deptLabels[d] || d}</span>
                                <span class="dept-bar-count"><strong>${count}</strong> reports</span>
                            </div>
                            <div class="dept-bar-track">
                                <div class="dept-bar-fill" style="width: ${widthPct}%; background-color: ${barColor};"></div>
                            </div>
                        `;
                        barRow.onclick = () => {
                            const deptSelect = document.getElementById('filter-dept');
                            if (deptSelect) {
                                deptSelect.value = d;
                                app.applyFilters();
                            }
                        };
                        deptContainer.appendChild(barRow);
                    });
                }
            },

            async changeReportStatus(folderId, newStatus, selectElement) {
                try {
                    selectElement.className = `status-badge status-${newStatus.toLowerCase()}`;
                    this.showToast(`Updating status to ${newStatus}...`);
                    const result = await this.callApi({
                        action: 'updateReportStatus',
                        folderId: folderId,
                        status: newStatus
                    });

                    if (result.status === "success") {
                        this.showToast(`Status updated successfully!`);
                        const report = this.state.reports.find(r => r.folderId === folderId);
                        if (report) report.status = newStatus;
                        this.renderDashboard();
                    } else {
                        throw new Error(result.message || "Failed to update status");
                    }
                } catch (err) {
                    alert("Error updating report status: " + err.message);
                    this.loadDashboardData();
                }
            },

            async deleteReport(folderId) {
                if (!confirm("Are you sure you want to delete this report?\n\nThis will remove it from Google Drive and trash all associated files.")) {
                    return;
                }

                this.showLoader(true, "DELETING REPORT... PLEASE WAIT");
                try {
                    const result = await this.callApi({
                        action: 'deleteReport',
                        folderId: folderId
                    });

                    if (result.status === "success") {
                        this.showToast("Report deleted successfully!");
                        this.state.reports = this.state.reports.filter(r => r.folderId !== folderId);
                        this.renderDashboard();
                    } else {
                        throw new Error(result.message || "Deletion failed");
                    }
                } catch (err) {
                    alert("Error deleting report: " + err.message);
                } finally {
                    this.showLoader(false);
                }
            },

            async editReport(folderId, docUrl) {
                this.showLoader(true, "LOADING REPORT... PLEASE WAIT");
                try {
                    let docId = "";
                    if (docUrl) {
                        const match = docUrl.match(/id=([a-zA-Z0-9_-]+)/) || docUrl.match(/\/d\/([a-zA-Z0-9_-]+)/);
                        if (match) docId = match[1];
                    }

                    if (!docId && !folderId) {
                        throw new Error("Could not parse file ID from URL: " + docUrl);
                    }

                    const result = await this.callApi({
                        action: 'getReport',
                        docId: docId,
                        folderId: folderId
                    });

                    if (result.status === "success") {
                        result.reportNo = this.state.reports.find(r => r.folderId === folderId)?.reportNo || "";
                        result.folderId = folderId;

                        this.applyLoadedReport(result);
                        this.closeCreateModal();
                        this.showToast("Report loaded successfully into editor!");
                    } else {
                        throw new Error(result.message || "Failed to get report details");
                    }
                } catch (err) {
                    alert("Error loading report for edit: " + err.message);
                } finally {
                    this.showLoader(false);
                }
            },

            async syncExistingReports() {
                if (!confirm("This will scan your Google Drive folders to build the centralized report registry database.\n\nDepending on the number of reports, this could take 1-2 minutes. Proceed?")) {
                    return;
                }

                this.showLoader(true, "SYNCING REGISTRY... PLEASE WAIT");
                try {
                    const result = await this.callApi({
                        action: 'syncRegistry'
                    });

                    if (result.status === "success") {
                        alert(`Sync complete! Found and registered ${result.count || 0} reports.`);
                        this.loadDashboardData();
                    } else {
                        throw new Error(result.message || "Sync failed");
                    }
                } catch (err) {
                    alert("Error syncing registry: " + err.message);
                } finally {
                    this.showLoader(false);
                }
            },

            showCreateReportScreen() {
                document.body.classList.remove('wizard-mode-active');
                document.getElementById('wizard-container').style.display = 'none';
                document.getElementById('screen-success').classList.remove('active');
                document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));

                const createScreen = document.getElementById('screen-create-report');
                if (createScreen) createScreen.classList.add('active');

                document.getElementById('screen-title').innerText = "Create New Report";

                // Hide search bar on this page
                const searchBar = document.querySelector('.top-bar-search');
                if (searchBar) searchBar.style.display = 'none';

                // Set active tab in sidebar
                document.querySelectorAll('.sidebar .nav-item').forEach(item => item.classList.remove('active'));
                const navCreate = document.getElementById('nav-create');
                if (navCreate) navCreate.classList.add('active');

                // Reset inner setup states
                document.getElementById('dept-grid').style.display = 'grid';
                document.getElementById('setup-section').style.display = 'none';
                document.querySelectorAll('.dept-card').forEach(c => c.classList.remove('active'));

                if (window.innerWidth <= 768) {
                    const sidebar = document.getElementById('sidebar');
                    const overlay = document.getElementById('sidebar-overlay');
                    if (sidebar && sidebar.classList.contains('open')) {
                        sidebar.classList.remove('open');
                        overlay.classList.remove('active');
                    }
                }
            }
        };

        app.init();
        window.app = app;
    