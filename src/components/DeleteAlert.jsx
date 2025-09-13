const DeleteAlert = ({ content, onDelete }) => {
    return (
        <div className="">
            <p className="text-sm">{content}</p>
            <div className="flex justify-end mt-6">
                <button
                    type="button"
                    className="add-bin add-bin-fill hover:bg-red-500 p-2 rounded-md"
                    onClick={onDelete}
                >
                    Delete
                </button>
            </div>
        </div>
    )
}
export default DeleteAlert