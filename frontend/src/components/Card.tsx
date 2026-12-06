
export interface Book {
    id?: string
    title?: string
    publish?: string
    image?: string
    authors?: string[]
}

export function Card({ id, title, publish, image }: Book) {
    return(
        <div
        style={{
            backgroundColor: "#ece9f4",
            boxShadow: '0 0px 5px 2px #bd0db738',
            height: '11em',
            borderRadius: '18px',
            display: "flex",
            flexDirection: 'column',
            alignItems: 'center',
            padding: '10px'
        }}>
            <img src={image} alt="Capa do Livro" height={140} style={{alignContent: 'center'}}/>
            <p style={{
                justifySelf: 'flex-end',
                marginBottom: 0,
            }}>{title?.slice(0, 25)+'...'}</p>
        </div>
    )
}