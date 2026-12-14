**Justin Baccam**

**Sweet Scoops – Project Setup**



**Prerequisites**



Before setting up the project, make sure you have the following:



A. **Node.js**

&#x20;  - Download at https://nodejs.org/

&#x20;  (npm is automatically included with Node.js)



B. **Visual Studio Code**

&#x20;  - Download at https://code.visualstudio.com/



**How to Use the Application**



1\. **Download the Project**



1\. Open the Sweet Scoops repository.

2\. Click the green Code button.

3\. Select Download ZIP.

4\. Extract the ZIP file to your desired location.

5\. Open the extracted baccam-icecream folder in Visual Studio Code.



2\. **Verify Node.js and npm**



Open the VS Code terminal by selecting Terminal → New Terminal.



Verify that Node.js and npm are installed:



node -v

npm -v





3\. **Install Project Dependencies**



Make sure the terminal is inside the root baccam-icecream folder.



Run:



**npm install**



This installs the packages listed in package.json: including React, React Router DOM, Tailwind CSS, PostCSS, and Autoprefixer.



4\. **Tailwind CSS Configuration**



The project already includes the Tailwind CSS and PostCSS configuration files. No additional installation is necessary for setting up the project.



The configuration files include:



\- **tailwind.config.js**

\- **postcss.config.js**



5\. **Run the App**



Start the server:



**npm start**



The application will run at:



**http://localhost:3000**



If it does not open automatically, type the address into your browser.





6\. **Stop the App**



To stop the server, go back to the terminal and press:



**Ctrl + C**





**Notes**



\- The node\_modules folder is not included in the GitHub repository. It is automatically generated when running npm install.



\- The package.json and package-lock.json files contain the project's dependency info.



\- The project was developed using Create React App, React Router, and Tailwind CSS.

