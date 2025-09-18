  // Tab Switching Functionality
  const upcomingTab = document.getElementById('upcoming-tab');
  const recentTab = document.getElementById('recent-tab');
  const upcomingEvents = document.getElementById('upcoming-events');
  const recentEvents = document.getElementById('recent-events');
  
  upcomingTab.addEventListener('click', () => {
      // Switch active tab styling
      upcomingTab.classList.add('bg-yellow-400', 'text-white', 'font-medium');
      upcomingTab.classList.remove('text-gray-700');
      recentTab.classList.remove('bg-yellow-400', 'text-white', 'font-medium');
      recentTab.classList.add('text-gray-700');
      
      // Show/hide content
      upcomingEvents.classList.remove('hidden');
      recentEvents.classList.add('hidden');
  });
  
  recentTab.addEventListener('click', () => {
      // Switch active tab styling
      recentTab.classList.add('bg-yellow-400', 'text-white', 'font-medium');
      recentTab.classList.remove('text-gray-700');
      upcomingTab.classList.remove('bg-yellow-400', 'text-white', 'font-medium');
      upcomingTab.classList.add('text-gray-700');
      
      // Show/hide content
      recentEvents.classList.remove('hidden');
      upcomingEvents.classList.add('hidden');
  });
  
  // Filter Dropdown Functionality
  const filterButton = document.getElementById('filter-button');
  const filterDropdown = document.getElementById('filter-dropdown');
  
  filterButton.addEventListener('click', () => {
      filterDropdown.classList.toggle('hidden');
  });
  
  // Close filter dropdown when clicking outside
  document.addEventListener('click', (event) => {
      if (!filterButton.contains(event.target) && !filterDropdown.contains(event.target)) {
          filterDropdown.classList.add('hidden');
      }
  });
  
  // Share button functionality
  const shareButtons = document.querySelectorAll('.fa-share-alt');
  shareButtons.forEach(btn => {
      btn.parentElement.addEventListener('click', (e) => {
          e.preventDefault();
          // In a real app, implement sharing functionality here
          alert('Share functionality would open here');
      });
  });
  
  // View Details button functionality
  const viewDetailsButtons = document.querySelectorAll('button:not(#upcoming-tab):not(#recent-tab):not(#filter-button)');
  viewDetailsButtons.forEach(btn => {
      if (btn.textContent === 'View Details') {
          btn.addEventListener('click', (e) => {
              const eventName = e.target.closest('.bg-white').querySelector('h3').textContent;
              alert(`You clicked to view details for: ${eventName}`);
              // In a real app, navigate to event details page
          });
      }
  });