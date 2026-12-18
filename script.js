
// Select menu elements
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

// Mobile navigation menu
menuBtn.addEventListener("click", function () {

    navLinks.classList.toggle("active");

        if (navLinks.classList.contains("active")) {
                menuBtn.textContent = "✕";
                        menuBtn.setAttribute("aria-expanded", "true");
                            } else {
                                    menuBtn.textContent = "☰";
                                            menuBtn.setAttribute("aria-expanded", "false");
                                                }

                                                });

                                                // Close menu after clicking a link
                                                const links = document.querySelectorAll("#navLinks a");

                                                links.forEach(function(link) {

                                                    link.addEventListener("click", function() {

                                                            navLinks.classList.remove("active");
                                                                    menuBtn.textContent = "☰";
                                                                            menuBtn.setAttribute("aria-expanded", "false");

                                                                                });

                                                                                });

                                                                                // Console message
                                                                                console.log("Deepak Portfolio Loaded Successfully!");
                                                                                