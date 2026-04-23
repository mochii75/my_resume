// 导航栏交互
document.addEventListener('DOMContentLoaded', function() {
    // 导航栏滚动效果
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
        } else {
            navbar.style.boxShadow = '0 2px 4px rgba(0, 0, 0, 0.1)';
        }
    });

    // 平滑滚动到锚点
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // 视频播放控制
    const videos = document.querySelectorAll('video');
    videos.forEach(video => {
        video.addEventListener('play', function() {
            // 暂停其他视频
            videos.forEach(otherVideo => {
                if (otherVideo !== video) {
                    otherVideo.pause();
                }
            });
        });
    });

    // 视频全屏放大功能
    const videoContainers = document.querySelectorAll('.video-container');
    videoContainers.forEach(container => {
        container.addEventListener('click', function() {
            const video = this.querySelector('video');
            const videoSrc = video.src;
            
            // 创建全屏覆盖层
            const overlay = document.createElement('div');
            overlay.className = 'fullscreen-overlay';
            
            // 创建全屏视频元素
            const fullscreenVideo = document.createElement('video');
            fullscreenVideo.className = 'fullscreen-video';
            fullscreenVideo.src = videoSrc;
            fullscreenVideo.controls = true;
            fullscreenVideo.currentTime = video.currentTime;
            if (!video.paused) {
                fullscreenVideo.play();
            }
            
            overlay.appendChild(fullscreenVideo);
            document.body.appendChild(overlay);
            document.body.style.overflow = 'hidden';
            
            // 点击关闭全屏
            overlay.addEventListener('click', function(e) {
                if (e.target === overlay) {
                    fullscreenVideo.pause();
                    document.body.removeChild(overlay);
                    document.body.style.overflow = '';
                }
            });
            
            // 按ESC键关闭全屏
            document.addEventListener('keydown', function escHandler(e) {
                if (e.key === 'Escape') {
                    fullscreenVideo.pause();
                    document.body.removeChild(overlay);
                    document.body.style.overflow = '';
                    document.removeEventListener('keydown', escHandler);
                }
            });
        });
    });

    // 页面加载动画
    const sections = document.querySelectorAll('.section');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = 1;
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, {
        threshold: 0.1
    });

    sections.forEach(section => {
        section.style.opacity = 0;
        section.style.transform = 'translateY(20px)';
        section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(section);
    });

    // 简历图片查看功能
    const resumeImages = document.querySelectorAll('.resume-img');
    resumeImages.forEach(img => {
        img.addEventListener('click', function() {
            const modal = document.createElement('div');
            modal.style.position = 'fixed';
            modal.style.top = 0;
            modal.style.left = 0;
            modal.style.width = '100%';
            modal.style.height = '100%';
            modal.style.backgroundColor = 'rgba(0, 0, 0, 0.9)';
            modal.style.display = 'flex';
            modal.style.alignItems = 'center';
            modal.style.justifyContent = 'center';
            modal.style.zIndex = 10000;
            modal.style.cursor = 'pointer';

            const modalImg = document.createElement('img');
            modalImg.src = this.src;
            modalImg.style.maxWidth = '90%';
            modalImg.style.maxHeight = '90%';
            modalImg.style.objectFit = 'contain';

            modal.appendChild(modalImg);
            document.body.appendChild(modal);

            modal.addEventListener('click', function() {
                document.body.removeChild(modal);
            });
        });
    });
});