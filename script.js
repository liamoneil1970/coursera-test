document.addEventListener('DOMContentLoaded', () => {
    const app = document.getElementById('app');
    const selectedComponents = {
        frame: null,
        wheels: null,
        groupset: null
    };

    function updateTotal() {
        const totalPriceEl = document.getElementById('total-price');
        const selectedContainer = document.getElementById('selected-components');
        let total = 0;
        selectedContainer.innerHTML = '';

        for (const type in selectedComponents) {
            const component = selectedComponents[type];
            if (component) {
                total += component.price;
                const itemEl = document.createElement('p');
                itemEl.textContent = `${type.charAt(0).toUpperCase() + type.slice(1)}: ${component.name} - $${component.price}`;
                selectedContainer.appendChild(itemEl);
            }
        }
        totalPriceEl.textContent = total;
    }

    function createComponentCard(component, type) {
        const card = document.createElement('div');
        card.className = 'component-card';
        card.innerHTML = `
            <img src="${component.image}" alt="${component.name}">
            <h4>${component.name}</h4>
            <p>$${component.price}</p>
        `;
        card.addEventListener('click', () => {
            selectedComponents[type] = component;
            // Add 'selected' class to the clicked card and remove from others
            document.querySelectorAll(`#${type}s-container .component-card`).forEach(c => c.classList.remove('selected'));
            card.classList.add('selected');
            updateTotal();
        });
        return card;
    }

    async function loadComponents() {
        try {
            const response = await fetch('components.json');
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            const data = await response.json();

            const framesContainer = document.getElementById('frames-container');
            const wheelsContainer = document.getElementById('wheels-container');
            const groupsetsContainer = document.getElementById('groupsets-container');

            data.frames.forEach(frame => framesContainer.appendChild(createComponentCard(frame, 'frame')));
            data.wheels.forEach(wheel => wheelsContainer.appendChild(createComponentCard(wheel, 'wheels')));
            data.groupsets.forEach(groupset => groupsetsContainer.appendChild(createComponentCard(groupset, 'groupset')));

        } catch (error) {
            console.error('Error loading components:', error);
            app.innerHTML = '<p>Could not load bike components. Please try again later.</p>';
        }
    }

    loadComponents();
});