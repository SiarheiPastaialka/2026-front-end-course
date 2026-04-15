function Accordion(element) {
    const panelHeadings = element.querySelectorAll('.work__item__subtitle')
    const panelContent = element.querySelectorAll('.work__item__bottom')

    let activePanel = null;
    let activePanelIndex = -1;
    let verticalPadding = 15;

    const activatePanel = index => {
        panelContent[index].style.height =
            Math.min(panelContent[index].scrollHeight, 162) + 'px';
    };

    const togglePanel = (index) => {
        const panel = panelHeadings[index];

        if(panel !== activePanel) {
            activePanel.classList.remove('active');
            panelContent[activePanelIndex].style.height = '0px'
            panelContent[activePanelIndex].style.padding = '0px'

            activatePanel(index)
            panel.classList.add('active')

            activePanel = panel;
            activePanelIndex = index;
        }
    }

    panelHeadings.forEach((panel, index) => {
        panel.classList.remove('active');

        if(index === 0) {
            activePanel = panel;
            activePanelIndex = index;
            panel.classList.add('active')
            activatePanel(index);
        }

        panel.addEventListener('click', () => togglePanel(index))
    })
}

new Accordion(document.querySelector('.work__wrapper-items'))