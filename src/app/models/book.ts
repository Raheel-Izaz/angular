export interface Book
{
    id?:number,
    title:string,
    description:string,
    author:string
}


export interface BookCreateDTO{
    title:string,
    description:string,
    author:string,
    genreId:number
}