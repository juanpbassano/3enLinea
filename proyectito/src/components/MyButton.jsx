
function MyButton({count, onClick}) {

    return (
        <button onClick={onClick}>
            Hiciste clic {count} veces
        </button>
    );
}
export default MyButton
