export default function TableRowLoader() {
    return (
        <tr>
            <td colSpan={6} className="text-center py-5">
                <div className="spinner-border text-primary" role="status">
                    <span className="visually-hidden">Loading...</span>
                </div>
                <p className="text-white-50 mt-3 mb-0">Loading...</p>
            </td>
        </tr>
    );
}