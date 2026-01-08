document.addEventListener('DOMContentLoaded', function() {

    // --- Smooth Scrolling for Navigation Links ---
    const navLinks = document.querySelectorAll('nav a[href^="#"]');

    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault(); // ป้องกันการกระโดดไปยังจุดหมายตามปกติ

            const targetId = this.getAttribute('href'); // ดึงค่าจาก href เช่น "#history"
            const targetSection = document.querySelector(targetId); // หา element ที่มี id ตรงกัน

            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: 'smooth' // ทำให้การเลื่อนเป็นแบบนุ่มนวล
                });
            }
        });
    });

});
// เมื่อโหลดหน้าเว็บเสร็จ
document.addEventListener('DOMContentLoaded', function() {
    // 1. เอฟเฟกต์ scroll สำหรับ navigation bar
    window.addEventListener('scroll', function() {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 50) {
            navbar.style.padding = '0.3rem 1rem';
            navbar.style.backgroundColor = 'rgba(139, 0, 0, 0.95)';
        } else {
            navbar.style.padding = '0.5rem 1rem';
            navbar.style.backgroundColor = 'var(--manu-dark-red)';
        }
    });
    
    // 2. เอฟเฟกต์ animation เมื่อ scroll ถึงแต่ละส่วน
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);
    
    // สังเกตการณ์ทุก section
    document.querySelectorAll('section').forEach(section => {
        observer.observe(section);
    });
    
    // 3. เอฟเฟกต์ hover สำหรับ player cards
    document.querySelectorAll('.player-card').forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-15px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
    
    // 4. ฟังก์ชัน smooth scroll สำหรับลิงก์ใน navbar
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                window.scrollTo({
                    top: target.offsetTop - 76, // ความสูงของ navbar
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // 5. ฟังก์ชันสำหรับแสดง/ซ่อนปุ่ม scroll to top
    const scrollToTopBtn = document.createElement('button');
    scrollToTopBtn.innerHTML = '↑';
    scrollToTopBtn.className = 'scroll-to-top';
    document.body.appendChild(scrollToTopBtn);
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 300) {
            scrollToTopBtn.style.display = 'block';
        } else {
            scrollToTopBtn.style.display = 'none';
        }
    });
    
    scrollToTopBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    // 6. ฟังก์ชันสำหรับแก้ไขปัญหาข้อมูลหาย
    function fixDataLoss() {
        // ตรวจสอบว่า navbar อยู่ในตำแหน่งที่ถูกต้อง
        const navbar = document.querySelector('.navbar');
        if (navbar) {
            navbar.style.position = 'fixed';
            navbar.style.top = '0';
            navbar.style.left = '0';
            navbar.style.width = '100%';
            navbar.style.zIndex = '1000';
        }
        
        // ตรวจสอบว่า body มี padding-top ที่ถูกต้อง
        document.body.style.paddingTop = '76px';
    }
    
    // เรียกใช้ฟังก์ชันเมื่อโหลดหน้าเว็บ
    fixDataLoss();
    
    // เรียกใช้ฟังก์ชันเมื่อ resize หน้าต่าง
    window.addEventListener('resize', fixDataLoss);
    
    // 7. ฟังก์ชันสำหรับป้องกันการหายของข้อมูลเมื่อ scroll
    let lastScrollTop = 0;
    window.addEventListener('scroll', function() {
        let scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        // แก้ไขปัญหา navbar ที่อาจหายไปเมื่อ scroll
        const navbar = document.querySelector('.navbar');
        if (navbar) {
            if (scrollTop > lastScrollTop && scrollTop > 100) {
                // Scroll down
                navbar.style.transform = 'translateY(-100%)';
            } else {
                // Scroll up
                navbar.style.transform = 'translateY(0)';
            }
        }
        
        lastScrollTop = scrollTop;
    });
});
document.addEventListener('DOMContentLoaded', function() {
    // --- Smooth Scrolling for Navigation Links ---
    const navLinks = document.querySelectorAll('nav a[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // --- Player Card Click Event ---
    const playerCards = document.querySelectorAll('.player-card');
    
    playerCards.forEach(card => {
        // 添加点击事件
        card.addEventListener('click', function() {
            const playerName = this.querySelector('.player-name').textContent;
            const playerNumber = this.querySelector('.player-number').textContent;
            const playerImage = this.querySelector('.player-image').src;
            const playerNationality = this.querySelector('.nationality').textContent;
            
            // 获取球员详细信息
            const playerDetails = getPlayerDetails(playerName);
            
            // 创建并显示模态框
            showPlayerModal(playerName, playerNumber, playerImage, playerNationality, playerDetails);
        });
        
        // 改进悬停效果
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px)';
            this.style.boxShadow = '0 15px 30px rgba(0,0,0,0.2)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
            this.style.boxShadow = '0 4px 15px rgba(0,0,0,0.1)';
        });
    });
    
    // --- 创建球员详情模态框 ---
    function showPlayerModal(name, number, image, nationality, details) {
        // 检查是否已存在模态框，如果有则移除
        const existingModal = document.querySelector('.player-modal');
        if (existingModal) {
            existingModal.remove();
        }
        
        // 创建模态框元素
        const modal = document.createElement('div');
        modal.className = 'player-modal';
        modal.innerHTML = `
            <div class="modal-overlay"></div>
            <div class="modal-content">
                <div class="modal-header">
                    <button class="close-modal">&times;</button>
                </div>
                <div class="modal-body">
                    <div class="player-detail-image">
                        <img src="${image}" alt="${name}">
                    </div>
                    <div class="player-detail-info">
                        <h2>${name}</h2>
                        <p class="player-detail-number">${number}</p>
                        <p class="player-detail-nationality">${nationality}</p>
                        
                        <div class="player-detail-stats">
                            <h3>สถิติฤดูกาล 2023/24</h3>
                            <div class="stats-grid">
                                <div class="stat-item">
                                    <div class="stat-value">${details.appearances}</div>
                                    <div class="stat-label">นัดที่ลงเล่น</div>
                                </div>
                                <div class="stat-item">
                                    <div class="stat-value">${details.goals}</div>
                                    <div class="stat-label">ประตู</div>
                                </div>
                                <div class="stat-item">
                                    <div class="stat-value">${details.assists}</div>
                                    <div class="stat-label">แอสซิสต์</div>
                                </div>
                            </div>
                        </div>
                        
                        <div class="player-detail-bio">
                            <h3>ข้อมูลส่วนตัว</h3>
                            <div class="bio-item">
                                <span class="bio-label">วันเกิด:</span>
                                <span>${details.birthdate}</span>
                            </div>
                            <div class="bio-item">
                                <span class="bio-label">ส่วนสูง:</span>
                                <span>${details.height}</span>
                            </div>
                            <div class="bio-item">
                                <span class="bio-label">ตำแหน่ง:</span>
                                <span>${details.position}</span>
                            </div>
                            <div class="bio-item">
                                <span class="bio-label">สังกัดก่อนหน้า:</span>
                                <span>${details.previousClub}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
        
        // 将模态框添加到页面
        document.body.appendChild(modal);
        
        // 添加关闭事件
        const closeBtn = modal.querySelector('.close-modal');
        const overlay = modal.querySelector('.modal-overlay');
        
        function closeModal() {
            modal.classList.add('closing');
            setTimeout(() => {
                modal.remove();
            }, 300);
        }
        
        closeBtn.addEventListener('click', closeModal);
        overlay.addEventListener('click', closeModal);
        
        // 显示模态框
        setTimeout(() => {
            modal.classList.add('show');
        }, 10);
    }
    
    // --- 获取球员详细信息 ---
    function getPlayerDetails(playerName) {
        // 这里是球员详细信息的数据库
        // 在实际应用中，这些数据可能来自API或数据库
        const playersData = {
            'อองเดร โอนานา': {
                appearances: '42',
                goals: '1',
                assists: '0',
                birthdate: '2 เมษายน 1996',
                height: '190 ซม.',
                position: 'ผู้รักษาประตู',
                previousClub: 'อินเตอร์ มิลาน'
            },
            'อัลทัย บายินดีร์': {
                appearances: '5',
                goals: '0',
                assists: '0',
                birthdate: '14 เมษายน 1998',
                height: '198 ซม.',
                position: 'ผู้รักษาประตู',
                previousClub: 'เฟเนร์บาห์เช่'
            },
            'ดิโอโก ดาล็อต': {
                appearances: '48',
                goals: '3',
                assists: '5',
                birthdate: '18 มีนาคม 1999',
                height: '183 ซม.',
                position: 'แบ็กขวา/แบ็กซ้าย',
                previousClub: 'ปอร์โต้'
            },
            'แอรอน วัน-บิซากา': {
                appearances: '29',
                goals: '1',
                assists: '2',
                birthdate: '26 พฤศจิกายน 1997',
                height: '183 ซม.',
                position: 'แบ็กขวา',
                previousClub: 'คริสตัล พาเลซ'
            },
            'วิกเตอร์ ลินเดอเลิฟ': {
                appearances: '30',
                goals: '1',
                assists: '0',
                birthdate: '17 กรกฎาคม 1994',
                height: '187 ซม.',
                position: 'เซ็นเตอร์แบ็ก',
                previousClub: 'ไบฟีกา'
            },
            'แฮร์รี แม็กไกวร์': {
                appearances: '31',
                goals: '2',
                assists: '1',
                birthdate: '5 มีนาคม 1993',
                height: '194 ซม.',
                position: 'เซ็นเตอร์แบ็ก',
                previousClub: 'เลสเตอร์ ซิตี้'
            },
            'ลิสันโด มาร์ติเนซ': {
                appearances: '25',
                goals: '1',
                assists: '0',
                birthdate: '18 มกราคม 1998',
                height: '175 ซม.',
                position: 'เซ็นเตอร์แบ็ก/กองกลาง',
                previousClub: 'อายักซ์'
            },
            'ราฟาแอล วาราน': {
                appearances: '28',
                goals: '2',
                assists: '1',
                birthdate: '25 เมษายน 1993',
                height: '191 ซม.',
                position: 'เซ็นเตอร์แบ็ก',
                previousClub: 'เรอัล มาดริด'
            },
            'ลุค ชอว์': {
                appearances: '15',
                goals: '0',
                assists: '3',
                birthdate: '12 กรกฎาคม 1995',
                height: '185 ซม.',
                position: 'แบ็กซ้าย',
                previousClub: 'เซาแธมป์ตัน'
            },
            'กาเซมีโร': {
                appearances: '39',
                goals: '7',
                assists: '5',
                birthdate: '23 กุมภาพันธ์ 1992',
                height: '185 ซม.',
                position: 'กองกลางตัวรับ',
                previousClub: 'เรอัล มาดริด'
            },
            'โคบี ไมนู': {
                appearances: '25',
                goals: '2',
                assists: '1',
                birthdate: '19 เมษายน 2005',
                height: '178 ซม.',
                position: 'กองกลาง',
                previousClub: 'อคาเดมี่ แมนยู'
            },
            'เมสัน เมานต์': {
                appearances: '20',
                goals: '1',
                assists: '1',
                birthdate: '10 มกราคม 1999',
                height: '181 ซม.',
                position: 'กองกลางตัวรุก',
                previousClub: 'เชลซี'
            },
            'บรูนู แฟร์นันด์ส': {
                appearances: '50',
                goals: '15',
                assists: '12',
                birthdate: '8 กันยายน 1994',
                height: '179 ซม.',
                position: 'กองกลางตัวรุก',
                previousClub: 'สปอร์ติง ลิสบอน'
            },
            'สก็อตต์ แม็คโทมิเนย์': {
                appearances: '35',
                goals: '10',
                assists: '3',
                birthdate: '8 ธันวาคม 1996',
                height: '193 ซม.',
                position: 'กองกลาง',
                previousClub: 'อคาเดมี่ แมนยู'
            },
            'โซฟียัน อัมราบัต': {
                appearances: '21',
                goals: '0',
                assists: '0',
                birthdate: '21 สิงหาคม 1996',
                height: '185 ซม.',
                position: 'กองกลางตัวรับ',
                previousClub: 'ฟิออเรนตินา (ยืมตัว)'
            },
            'อาเลฆานโด การ์นาโช': {
                appearances: '36',
                goals: '7',
                assists: '4',
                birthdate: '1 กรกฎาคม 2004',
                height: '180 ซม.',
                position: 'ปีกซ้าย/ขวา',
                previousClub: 'อคาเดมี่ แมนยู'
            },
            'มาร์คัส แรชฟอร์ด': {
                appearances: '43',
                goals: '8',
                assists: '5',
                birthdate: '31 ตุลาคม 1997',
                height: '185 ซม.',
                position: 'ปีกซ้าย/กองหน้า',
                previousClub: 'อคาเดมี่ แมนยู'
            },
            'รัสมุส ฮอยลุนด์': {
                appearances: '37',
                goals: '14',
                assists: '2',
                birthdate: '4 กุมภาพันธ์ 2003',
                height: '191 ซม.',
                position: 'กองหน้าตัวเป้า',
                previousClub: 'อาตาลันตา'
            },
            'อันโตนี': {
                appearances: '29',
                goals: '1',
                assists: '1',
                birthdate: '24 กุมภาพันธ์ 2000',
                height: '174 ซม.',
                position: 'ปีกขวา',
                previousClub: 'อายักซ์'
            }
        };
        
        // 返回球员详细信息，如果没有找到则返回默认值
        return playersData[playerName] || {
            appearances: '0',
            goals: '0',
            assists: '0',
            birthdate: 'ไม่มีข้อมูล',
            height: 'ไม่มีข้อมูล',
            position: 'ไม่มีข้อมูล',
            previousClub: 'ไม่มีข้อมูล'
        };
    }
    
    // --- Navigation Bar Scroll Effect ---
    window.addEventListener('scroll', function() {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 50) {
            navbar.style.padding = '0.3rem 1rem';
            navbar.style.backgroundColor = 'rgba(139, 0, 0, 0.95)';
        } else {
            navbar.style.padding = '0.5rem 1rem';
            navbar.style.backgroundColor = 'var(--manu-dark-red)';
        }
    });
    
    // --- Scroll to Top Button ---
    const scrollToTopBtn = document.createElement('button');
    scrollToTopBtn.innerHTML = '↑';
    scrollToTopBtn.className = 'scroll-to-top';
    document.body.appendChild(scrollToTopBtn);
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 300) {
            scrollToTopBtn.style.display = 'block';
        } else {
            scrollToTopBtn.style.display = 'none';
        }
    });
    
    scrollToTopBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    // --- Fix Data Loss Issues ---
    function fixDataLoss() {
        const navbar = document.querySelector('.navbar');
        if (navbar) {
            navbar.style.position = 'fixed';
            navbar.style.top = '0';
            navbar.style.left = '0';
            navbar.style.width = '100%';
            navbar.style.zIndex = '1000';
        }
        
        document.body.style.paddingTop = '76px';
    }
    
    fixDataLoss();
    window.addEventListener('resize', fixDataLoss);
    
    // --- Auto-hide Navigation on Scroll ---
    let lastScrollTop = 0;
    window.addEventListener('scroll', function() {
        let scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        const navbar = document.querySelector('.navbar');
        if (navbar) {
            if (scrollTop > lastScrollTop && scrollTop > 100) {
                navbar.style.transform = 'translateY(-100%)';
            } else {
                navbar.style.transform = 'translateY(0)';
            }
        }
        
        lastScrollTop = scrollTop;
    });
});