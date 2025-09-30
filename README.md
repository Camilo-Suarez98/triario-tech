# Triario Tech - Explanatory Repository

 This repository contains a sample of the code used in the Triario test, which is hosted and runs on HubSpot. **This repository is not functional on its own**, but serves as a reference and documentation of the code found in HubSpot.

 Here is the link to the project: https://50525133.hs-sites.com/triario-technical-test

 ## Project Structure

 The project is organized in the `modules/` folder, where each subfolder corresponds to a custom module used on the landing page. The content of each module and its files is explained below:

 ### Custom Modules

 Each module has the following structure:

- `fields.json`: Defines the configurable fields of the module in HubSpot.
- `meta.json`: Contains module metadata, such as name, description, and general configuration.
- `module.css`: CSS styles specific to the module.
- `module.html`: HTML structure of the module.
 - `module.js`: JavaScript logic associated with the module.

 #### Example of included modules:
 - `events-list.module/`: Module to display a list of events.
 - `faqs.module/`: Module to display frequently asked questions.
 - `hero-banner-slider.module/`: Module to display a main banner with a slider.
 - `testimonial.module/`: Module to display customer testimonials.

 ## Important

 - **This repository cannot be executed directly**. The code presented here must be uploaded and configured in HubSpot to function correctly on the website.
 - The files and folders present here are only a reference to the development carried out as a technical test for Triario.