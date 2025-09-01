


import { TextBlock } from "../../../../../utils/style_components"

const sections = [
    {
        name: 'Dispositivos',
        questions: [...Array(5).keys()].map(i => ({
            q: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam scelerisque?',
            a: 'Respuesta?'
        }))
    },
    {
        name: 'Suscripciones',
        questions: [...Array(5).keys()].map(i => ({
            q: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam scelerisque?',
            a: 'Respuesta?'
        }))
    },
    {
        name: 'Perfiles',
        questions: [...Array(5).keys()].map(i => ({
            q: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam scelerisque?',
            a: 'Respuesta?'
        }))
    },
]

export const Faq = () => {
    return (
        <Row style={{ gridTemplateColumns: '100%', alignSelf: 'start', padding: '0 5vw' }}>
            <TextBlock style={{ justifyContent: 'start', fontSize: '1.8vh', paddingBottom: '2vh' }}>Preguntas Frecuentes</TextBlock>
            {
                sections.map(section => (
                    <div key={section.name}>
                        <TextBlock style={{ justifyContent: 'start', fontSize: '1.4vh', paddingTop: '1.5vh' }}>{section.name}</TextBlock>

                    </div>
                ))
            }

        </Row>
    )
}