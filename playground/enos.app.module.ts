/* eslint-disable */
// @ts-ignore
// @ts-nocheck
import { Module } from "@nestjs/common";
import { AppController } from "src/app.controller";

@Module({
    imports:[BlueewebModule,
        CleanCodeModule
    ],
    controllers: [AppController],
    providers:[Mycerebro]
})

export class EnosAppModule {
    constructor() {
        console.log('coloco lo que quiera que se ejecute')
    };
}