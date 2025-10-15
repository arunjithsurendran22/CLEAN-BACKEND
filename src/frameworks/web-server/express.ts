import express from "express";
import morgan from 'morgan'
import cors from 'cors'
import mongoSanitize from 'express-mongo-sanitize'
import { Express } from "express-serve-static-core";



export default function expressConfig(app: Express) {

    app.use(cors())
    app.use(morgan('dev'));
    app.use(express.json());
    app.use(express.urlencoded({ extended: true }));
    app.use(mongoSanitize())
    app.use('/download',express.static('download'));


}