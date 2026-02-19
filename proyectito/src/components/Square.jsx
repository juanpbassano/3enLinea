

const Square = ({ value, onSquareClick }) => {




    return (
        <button className='square'
            style={{ height: '2rem', width: '2rem' }}
            onClick={onSquareClick}>
            {value}
        </button>
    )
}

export default Square