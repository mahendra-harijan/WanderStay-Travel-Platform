document.addEventListener('DOMContentLoaded', function() {
    const navbar = document.querySelector('.navbar');
    const mobileMenuToggler = document.getElementById('mobileMenuToggler');
    const sidePanel = document.getElementById('sidePanel');
    const sidePanelOverlay = document.getElementById('sidePanelOverlay');
    const closePanel = document.getElementById('closePanel');
    const allListingsLink = document.getElementById('allListingsLink');
    const sideAllListingsLink = document.getElementById('sideAllListingsLink');
    
    // Function to adjust button text based on screen width
    function adjustButtonText() {
      const buttons = document.querySelectorAll('.nav-button');
      const screenWidth = window.innerWidth;
      
      buttons.forEach(button => {
        const icon = button.querySelector('i');
        const textSpan = button.querySelector('span');
        
        if (textSpan) {
          if (screenWidth < 1200 && screenWidth >= 992) {
            // For medium desktop screens, show only icons
            textSpan.style.display = 'none';
            if (icon) icon.style.marginRight = '0';
          } else if (screenWidth < 1400 && screenWidth >= 1200) {
            // For Add button on smaller wide screens
            if (button.classList.contains('btn-add-listing')) {
              textSpan.textContent = 'Add';
              if (icon) icon.style.marginRight = '0.3rem';
            }
          } else {
            // For large screens, show full text
            if (button.classList.contains('btn-add-listing')) {
              textSpan.textContent = 'Add New Listing';
            }
            textSpan.style.display = 'inline';
            if (icon) icon.style.marginRight = '0.5rem';
          }
        }
      });
      
      // Adjust user welcome text
      const userWelcome = document.querySelector('.user-welcome');
      if (userWelcome) {
        const welcomeText = userWelcome.querySelector('span');
        const welcomeIcon = userWelcome.querySelector('i');
        
        if (screenWidth < 1200 && screenWidth >= 992) {
          if (welcomeText) welcomeText.style.display = 'none';
          if (welcomeIcon) welcomeIcon.style.marginRight = '0';
        } else {
          if (welcomeText) welcomeText.style.display = 'inline';
          if (welcomeIcon) welcomeIcon.style.marginRight = '0.5rem';
        }
      }
    }
    
    // Add scroll effect
    window.addEventListener('scroll', function() {
      if (window.scrollY > 10) {
        navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.08)';
        navbar.style.background = 'rgba(255, 255, 255, 0.95)';
      } else {
        navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.05)';
        navbar.style.background = 'linear-gradient(135deg, #ffffff 0%, #f8f9ff 100%)';
      }
    });
    
    // Open side panel on mobile
    mobileMenuToggler.addEventListener('click', function() {
      sidePanel.classList.add('active');
      sidePanelOverlay.classList.add('active');
      document.body.style.overflow = 'hidden';
    });
    
    // Close side panel
    function closeSidePanel() {
      sidePanel.classList.remove('active');
      sidePanelOverlay.classList.remove('active');
      document.body.style.overflow = '';
    }
    
    closePanel.addEventListener('click', closeSidePanel);
    sidePanelOverlay.addEventListener('click', closeSidePanel);
    
    // Close panel when clicking on links
    const sidePanelLinks = document.querySelectorAll('.side-panel-nav a');
    sidePanelLinks.forEach(link => {
      link.addEventListener('click', function(e) {
        setTimeout(closeSidePanel, 300);
      });
    });
    
    // Set active link based on current URL
    function setActiveLink() {
      const currentPath = window.location.pathname;
      const allNavLinks = document.querySelectorAll('.nav-link, .side-panel-nav a');
      
      allNavLinks.forEach(link => {
        link.classList.remove('active');
      });
      
      if (currentPath === '/' || currentPath.startsWith('/listing')) {
        if (allListingsLink) allListingsLink.classList.add('active');
        if (sideAllListingsLink) sideAllListingsLink.classList.add('active');
      }
      
      allNavLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (href === currentPath) {
          link.classList.add('active');
        }
      });
    }
    
    // Initial setup
    setActiveLink();
    adjustButtonText();
    
    // Adjust on resize
    window.addEventListener('resize', adjustButtonText);
    
    // Add animation
    const desktopNavItems = document.querySelectorAll('.desktop-nav-item');
    desktopNavItems.forEach((item, index) => {
      item.style.setProperty('--item-index', index);
    });
  });