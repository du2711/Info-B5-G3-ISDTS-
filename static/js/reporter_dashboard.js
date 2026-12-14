document.addEventListener('DOMContentLoaded', function () {

    // ==========================================
    // 1. PERSONAL REPORTER STATUS CHART
    // ==========================================

    const chartCanvas = document.getElementById('reporterStatusChart');

    if (chartCanvas && window.IntelliChart) {

        const open = Number(chartCanvas.dataset.open) || 0;
        const progress = Number(chartCanvas.dataset.progress) || 0;
        const verification = Number(chartCanvas.dataset.verification) || 0;
        const resolved = Number(chartCanvas.dataset.resolved) || 0;

        const labels = [
            'Open',
            'In Progress',
            'Awaiting Verification',
            'Resolved'
        ];

        const values = [
            open,
            progress,
            verification,
            resolved
        ];

        const colors = [
            '#C4457C', // Open - Rich raspberry pink
            '#F9DC5C', // In Progress - Golden Sun Yellow
            '#228B22', // Awaiting Verification - Forest Green
            '#2874A6'  // Resolved - Ocean Blue
        ];

        new window.IntelliChart(chartCanvas, {
            type: 'doughnut',
            data: {
                labels: labels,
                datasets: [{
                    data: values,
                    backgroundColor: colors
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                animationDuration: 1400
            }
        });

    }

    // ==========================================
    // 2. REPORTER ISSUE SEARCH AND FILTER
    // ==========================================

    const searchInput = document.getElementById('reporterIssuesSearch');
    const statusFilter = document.getElementById('reporterStatusFilter');
    const emptyMessage = document.getElementById('reporterFilterEmpty');

    const recentIssuesSection = document.querySelector('.reporter-issue-filters');

    if (!searchInput || !statusFilter || !recentIssuesSection) {
        return;
    }

    const recentIssuesContainer = recentIssuesSection.parentElement;

    const rows = recentIssuesContainer.querySelectorAll(
        'tr.reporter-issue-row'
    );

    function filterIssues() {
        const searchTerm = searchInput.value.toLowerCase().trim();
        const selectedStatus = statusFilter.value.toLowerCase();

        let visibleCount = 0;

        rows.forEach(function (row) {
            const issueText = (row.dataset.search || '').toLowerCase();
            const issueStatus = (row.dataset.status || '').toLowerCase();

            const matchesSearch = issueText.includes(searchTerm);
            const matchesStatus =
                !selectedStatus || issueStatus === selectedStatus;

            const shouldShow = matchesSearch && matchesStatus;

            row.style.display = shouldShow ? '' : 'none';

            if (shouldShow) {
                visibleCount++;
            }
        });

        if (emptyMessage) {
            emptyMessage.hidden = visibleCount > 0;
        }
    }

    searchInput.addEventListener('input', filterIssues);
    statusFilter.addEventListener('change', filterIssues);
});

// Interactive Reporter KPI Cards
document.querySelectorAll(
    '.reporter-metrics-grid .stat-card'
).forEach(card => {
    card.addEventListener('click', () => {
        document.querySelectorAll(
            '.reporter-metrics-grid .stat-card'
        ).forEach(item => {
            item.classList.remove('is-active');
        });

        card.classList.add('is-active');
    });
});
