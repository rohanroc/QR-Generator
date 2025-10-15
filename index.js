// const inquirer = require('inquirer');
import inquirer from 'inquirer';
import qr from 'qr-image';
import fs from 'fs';

inquirer
    .prompt([
        {
            message: "Type in your URL: ",
            name: "URL",
        }
    ])
    .then((answers) => {
        const url = answers.URL;
        console.log(url);
        let qr_svg = qr.image(url);
        qr_svg.pipe(fs.createWriteStream('qr_image.png'));
    })
    .catch((error) => {
        console.error(error);
    });