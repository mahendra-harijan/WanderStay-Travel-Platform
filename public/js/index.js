document.addEventListener('DOMContentLoaded', function() {
    // Store original listings HTML
    const listingsContainer = document.getElementById('listingsContainer');
    let originalListingsHTML = listingsContainer.innerHTML;
    let originalListingItems = Array.from(document.querySelectorAll('.listing-item'));
    
    // Get all elements
    const filters = document.querySelectorAll('#filters .filter');
    const searchInput = document.getElementById('searchInput');
    const clearSearchBtn = document.getElementById('clearSearch');
    const taxToggle = document.getElementById('taxToggle');
    const searchStats = document.getElementById('searchStats');
    
    // Variables to track current state
    let currentCategory = 'All';
    let currentSearch = '';
    let totalListings = originalListingItems.length;
    
    // Initialize clear button visibility
    updateClearButton();
    
    // Function to update clear button visibility
    function updateClearButton() {
      if (searchInput.value.trim() !== '') {
        clearSearchBtn.classList.add('active');
      } else {
        clearSearchBtn.classList.remove('active');
      }
    }
    
    // Function to update search stats
    function updateSearchStats(visibleCount) {
      if (currentSearch) {
        searchStats.innerHTML = `<i class="fa-solid fa-info-circle"></i> <strong>${visibleCount}</strong> of ${totalListings} listings match "${currentSearch}"`;
      } else if (currentCategory !== 'All') {
        searchStats.innerHTML = `<i class="fa-solid fa-info-circle"></i> <strong>${visibleCount}</strong> ${currentCategory.toLowerCase()} listings`;
      } else {
        searchStats.innerHTML = `<i class="fa-solid fa-info-circle"></i> <strong>${visibleCount}</strong> listings available`;
      }
    }
    
    // Function to highlight search terms
    function highlightSearchTerms(element, searchTerm) {
      if (!searchTerm) return element.textContent;
      
      const text = element.textContent;
      const regex = new RegExp(`(${searchTerm.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi');
      return text.replace(regex, '<mark class="search-highlight">$1</mark>');
    }
    
    // Function to remove all highlights from elements
    function removeAllHighlights() {
      const listingItems = document.querySelectorAll('.listing-item');
      listingItems.forEach(item => {
        // Remove highlighting from title
        const titleElement = item.querySelector('.card-title');
        const originalTitle = titleElement.getAttribute('data-original');
        if (originalTitle) {
          titleElement.innerHTML = originalTitle;
          titleElement.removeAttribute('data-original');
        }
        
        // Remove highlighting from description
        const descElement = item.querySelector('.card-text');
        const originalDesc = descElement.getAttribute('data-original');
        if (originalDesc) {
          descElement.innerHTML = originalDesc;
          descElement.removeAttribute('data-original');
        }
      });
    }
    
    // Function to filter listings
    function filterListings() {
      const listingItems = document.querySelectorAll('.listing-item');
      let visibleCount = 0;
      const searchTerm = currentSearch.toLowerCase();
      
      // First, remove all existing highlights if search is empty
      if (!searchTerm) {
        removeAllHighlights();
      }
      
      listingItems.forEach(item => {
        const itemCategory = item.getAttribute('data-category');
        const itemTitle = item.getAttribute('data-title');
        const itemLocation = item.getAttribute('data-location');
        const itemDescription = item.getAttribute('data-description');
        
        // Check category filter
        const categoryMatch = currentCategory === 'All' || itemCategory === currentCategory;
        
        // Check search filter
        let searchMatch = true;
        if (searchTerm) {
          searchMatch = itemTitle.includes(searchTerm) || 
                       itemLocation.includes(searchTerm) || 
                       itemDescription.includes(searchTerm);
        }
        
        // Show/hide based on filters
        if (categoryMatch && searchMatch) {
          item.style.display = 'block';
          visibleCount++;
          
          // Highlight search terms if search is active
          if (searchTerm) {
            const titleElement = item.querySelector('.card-title');
            const originalTitle = titleElement.getAttribute('data-original') || titleElement.textContent;
            titleElement.setAttribute('data-original', originalTitle);
            titleElement.innerHTML = highlightSearchTerms(titleElement, searchTerm);
            
            // Also highlight in description if needed
            const descElement = item.querySelector('.card-text');
            const originalDesc = descElement.getAttribute('data-original') || descElement.textContent;
            descElement.setAttribute('data-original', originalDesc);
            descElement.innerHTML = highlightSearchTerms(descElement, searchTerm);
          } else {
            // If no search term, ensure no highlights remain
            const titleElement = item.querySelector('.card-title');
            const originalTitle = titleElement.getAttribute('data-original');
            if (originalTitle) {
              titleElement.innerHTML = originalTitle;
              titleElement.removeAttribute('data-original');
            }
            
            const descElement = item.querySelector('.card-text');
            const originalDesc = descElement.getAttribute('data-original');
            if (originalDesc) {
              descElement.innerHTML = originalDesc;
              descElement.removeAttribute('data-original');
            }
          }
        } else {
          item.style.display = 'none';
          
          // Remove highlighting if hidden
          if (searchTerm) {
            const titleElement = item.querySelector('.card-title');
            const originalTitle = titleElement.getAttribute('data-original');
            if (originalTitle) {
              titleElement.innerHTML = originalTitle;
              titleElement.removeAttribute('data-original');
            }
            
            const descElement = item.querySelector('.card-text');
            const originalDesc = descElement.getAttribute('data-original');
            if (originalDesc) {
              descElement.innerHTML = originalDesc;
              descElement.removeAttribute('data-original');
            }
          }
        }
      });
      
      // Update search statistics
      updateSearchStats(visibleCount);
      
      // Show no results message if needed
      showNoResultsMessage(visibleCount);
    }
    
    // Function to show no results message
    function showNoResultsMessage(count) {
      // Remove existing message if any
      const existingMsg = listingsContainer.querySelector('.no-results-msg');
      if (existingMsg) {
        existingMsg.remove();
      }
      
      // Add message if no listings found
      if (count === 0) {
        const msg = document.createElement('div');
        msg.className = 'col-12 no-results-msg';
        
        let message, suggestion;
        if (currentSearch && currentCategory !== 'All') {
          message = `No "${currentSearch}" found in ${currentCategory} category`;
          suggestion = 'Try changing your search term or select a different category';
        } else if (currentSearch) {
          message = `No results for "${currentSearch}"`;
          suggestion = 'Try searching for different destinations or browse all categories';
        } else if (currentCategory !== 'All') {
          message = `No listings in ${currentCategory} category`;
          suggestion = 'Check other categories or come back later';
        } else {
          message = 'No listings available';
          suggestion = 'Please check back later or add a new listing';
        }
        
        msg.innerHTML = `
          <div class="no-results-container">
            <i class="fa-solid fa-compass"></i>
            <h3>${message}</h3>
            <p>${suggestion}</p>
            <button class="btn btn-primary btn-sm" id="resetFiltersBtn">
              <i class="fa-solid fa-rotate-left me-2"></i>Show All Listings
            </button>
          </div>
        `;
        
        listingsContainer.appendChild(msg);
        
        // Add event listener to reset button
        document.getElementById('resetFiltersBtn').addEventListener('click', resetAllFilters);
      }
    }
    
    // Add click event to each category filter
    filters.forEach(filter => {
      filter.addEventListener('click', function() {
        currentCategory = this.getAttribute('data-category');
        
        // Update active state
        filters.forEach(f => f.classList.remove('active'));
        this.classList.add('active');
        
        // Apply filters
        filterListings();
        
        // Scroll active filter into view on mobile
        if (window.innerWidth < 768) {
          this.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
        }
      });
    });
    
    // Search functionality with debouncing
    let searchTimeout;
    searchInput.addEventListener('input', function() {
      clearTimeout(searchTimeout);
      
      // Update clear button visibility
      updateClearButton();
      
      searchTimeout = setTimeout(() => {
        currentSearch = this.value.trim().toLowerCase();
        filterListings();
      }, 300);
    });
    
    // Enter key to trigger search
    searchInput.addEventListener('keypress', function(e) {
      if (e.key === 'Enter') {
        clearTimeout(searchTimeout);
        currentSearch = this.value.trim().toLowerCase();
        filterListings();
      }
    });
    
    // Clear search button - FIXED to remove highlights
    clearSearchBtn.addEventListener('click', function() {
      searchInput.value = '';
      currentSearch = '';
      updateClearButton();
      
      // Remove all highlights when clearing search
      removeAllHighlights();
      
      filterListings();
      searchInput.focus();
    });
    
    // Tax toggle functionality
    taxToggle.addEventListener('change', function() {
      const taxInfoElements = document.querySelectorAll('.tax-info');
      const toggleLabel = document.querySelector('.toggle-label');
      
      if (this.checked) {
        taxInfoElements.forEach(el => {
          el.style.display = 'block';
        });
        toggleLabel.textContent = 'Prices with GST';
      } else {
        taxInfoElements.forEach(el => {
          el.style.display = 'none';
        });
        toggleLabel.textContent = 'Show prices with GST';
      }
    });
    
    // Reset all filters function - FIXED to remove highlights
    function resetAllFilters() {
      // Reset search
      searchInput.value = '';
      currentSearch = '';
      updateClearButton();
      
      // Reset category filter
      filters.forEach(f => f.classList.remove('active'));
      const allFilter = document.querySelector('[data-category="All"]');
      if (allFilter) {
        allFilter.classList.add('active');
      }
      currentCategory = 'All';
      
      // Reset tax toggle
      taxToggle.checked = false;
      const taxInfoElements = document.querySelectorAll('.tax-info');
      taxInfoElements.forEach(el => {
        el.style.display = 'none';
      });
      document.querySelector('.toggle-label').textContent = 'Show prices with GST';
      
      // Remove all highlights
      removeAllHighlights();
      
      // Restore all listings
      const listingItems = document.querySelectorAll('.listing-item');
      listingItems.forEach(item => {
        item.style.display = 'block';
      });
      
      // Update stats
      updateSearchStats(listingItems.length);
      
      // Remove no results message if exists
      const noResultsMsg = listingsContainer.querySelector('.no-results-msg');
      if (noResultsMsg) {
        noResultsMsg.remove();
      }
      
      // Focus search input
      searchInput.focus();
    }
    
    // Make function available globally
    window.resetAllFilters = resetAllFilters;
    
    // Keyboard shortcuts
    document.addEventListener('keydown', function(e) {
      // Ctrl+F or Cmd+F to focus search
      if ((e.ctrlKey || e.metaKey) && e.key === 'f') {
        e.preventDefault();
        searchInput.focus();
      }
      // Escape to clear search
      if (e.key === 'Escape' && document.activeElement === searchInput) {
        searchInput.value = '';
        currentSearch = '';
        updateClearButton();
        removeAllHighlights();
        filterListings();
      }
    });
    
    // Auto-scroll active filter into view on load if needed
    const activeFilter = document.querySelector('.filter.active');
    if (activeFilter && window.innerWidth < 768) {
      setTimeout(() => {
        activeFilter.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
      }, 100);
    }
  });