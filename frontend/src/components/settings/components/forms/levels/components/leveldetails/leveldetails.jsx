import { Button, Form } from "react-bootstrap"
import { Col, Row, Icon, SlideInPanel, TextBlock } from "../../../../../../../utils/style_components"
import React from "react";
import { useAuth } from "../../../../../../../hooks";


export const LevelDetails = ({ details, setDetails }) => {
    const [validated, setValidated] = React.useState(false);
    const [values, setValues] = React.useState({});
    const auth = useAuth();

    const handleSubmit = async (event) => {
        const form = event.currentTarget;
        console.log(values);
        if (form.checkValidity() === false) {
            event.preventDefault();
            event.stopPropagation();
        } else {
            ///////////////////////////////////////////////////////////////////////////////////////////// Form Submit
            const resPromise = await fetch(`${auth.globalUrl.href}/user`, {
                method: "POST",
                headers: {
                    accept: "application/json",
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${auth.token}`,
                },
                body: JSON.stringify({ ...values, "otherParams": "...params" })
            }).catch((err) => err);

            const response = await resPromise
                .json()
                .then((res) => res.data)
                .catch((err) => err.error);

            response && console.log(response);
            ///////////////////////////////////////////////////////////////////////////////////////////// Form Submit
        }
        setValidated(true);
    };

    const handleValues = (event) => {
        const name = event.target.name;
        const value = event.target.value;
        setValues(currentValues => ({ ...currentValues, [name]: value }));
    }

    return (
        <SlideInPanel data={details} style={{ left: '31rem' }}>{
            details &&
            <Row width="100%" style={{ gridTemplateColumns: '100%' }}>
                <Col id="breadcrumbs">
                    <Row className='w-100'>
                        <Col width="max-content">
                            <Button onClick={() => setDetails(false)} className="border-0 bg-transparent text-black">
                                <TextBlock>
                                    <p className="fw-bold d-inline fs-2">&lt;</p>
                                    <p className="fw-bold d-inline fs-3 px-3">Niveles</p>
                                </TextBlock>
                            </Button>
                        </Col>
                        <Col width="1fr" />
                        <Col width='max-content'>
                            <Icon>edit</Icon>
                        </Col>
                    </Row>
                </Col>
                <Col id="name" className='my-1'>
                    <Row>
                        <Col width='max-content'>{
                            details?.level ?
                                <p className="fs-3">{`Nivel ${details.level} - ${details.name}`}</p>
                                :
                                <p className="fs-3">{`Nuevo nivel`}</p>

                        }</Col>
                        <Col width='1fr' />
                    </Row>
                </Col>

                <Col id='table'>
                    <Row style={{ gap: 0 }}>
                        <Col width='1fr' className='p-0 m-0'>Nombre del Nivel</Col>
                        <Col width='1fr' className='p-0 m-0'>Nivel Superior</Col>
                        <Col width='1fr' className='p-0 m-0'> Nivel Inferior</Col>
                    </Row>
                    {
                        details?.members?.map(member => (
                            <Row style={{ gap: 0 }}>
                                <Col width='1fr' className='border py-3 px-0 m-0'>{member.name}</Col>
                                <Col width='1fr' className='border py-3 px-0 m-0'>{member.upper_level}</Col>
                                <Col width='1fr' className='border py-3 px-0 m-0'>{member.lower_level || 'x x x'}</Col>
                            </Row>
                        ))
                    }
                    <Row role='button' className='border-round' style={{ color: '#4A84EF', border: 'solid #4A84EF 1px', margin: '1vh 0' }}>
                        <Col width='1fr' />
                        <Col width='max-content'>
                            <TextBlock>
                                <Icon>add</Icon>
                                Agregar elemento
                            </TextBlock>
                        </Col>
                        <Col width='1fr' />
                    </Row>
                </Col>
            </Row>
        }</SlideInPanel>
    )
}