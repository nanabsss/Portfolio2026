const menuToggle = document.getElementById("menu-toggle");
const navbar = document.getElementById("navbar");

menuToggle.addEventListener("click", () => {
    navbar.classList.toggle("active");
});

document.querySelectorAll(".navbar a").forEach(link => {
    link.addEventListener("click", () => {
        navbar.classList.remove("active");
    });
});

const projects = {
    plushie: {
        title: "PlushieLand",
        category: "Projeto recente · 01",
        description: "Conheça o projeto PlushieLand!",
        link: "PlushieLand/PlushieLand.html"
    },

    aespa: {
        title: "Aespa Lemonade",
        category: "Projeto recente · 02",
        description: "Conheça o projeto Aespa Lemonade!",
        link: "AespaLemonade/AespaLemonade.html"
    }
};

const modal = document.getElementById("project-modal");
const modalClose = document.getElementById("modal-close");

const modalTitle = document.getElementById("modal-title");
const modalCategory = document.getElementById("modal-category");
const modalDescription = document.getElementById("modal-description");
const modalLink = document.getElementById("modal-link");


document.querySelectorAll(".project-button").forEach(button => {

    button.addEventListener("click", () => {

        const projectId = button.dataset.project;
        const project = projects[projectId];

        modalTitle.textContent = project.title;
        modalCategory.textContent = project.category;
        modalDescription.textContent = project.description;
        modalLink.href = project.link;

        modal.classList.add("active");

    });

});

modalClose.addEventListener("click", () => {
    modal.classList.remove("active");
});

modal.addEventListener("click", (event) => {

    if (event.target === modal) {
        modal.classList.remove("active");
    }

});

document.addEventListener("keydown", (event) => {

    if (event.key === "Escape") {
        modal.classList.remove("active");
    }

});

/*obrigado thominhas pela ideia do pop up*/