import PropTypes from 'prop-types'

export const FirstApp = (props) => {

    console.log(props);

    return (
        <>
            <h1> {props.title} </h1>
            <p> {props.subtitle} </p>
        </>
    )
}