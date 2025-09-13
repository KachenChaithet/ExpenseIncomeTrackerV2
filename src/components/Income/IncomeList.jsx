import { LuDownload } from "react-icons/lu"
import TransactionInfoCard from "../Card/TransactionInfoCard"
import moment from "moment"

const IncomeList = ({ transactions, onDelete, onDowload }) => {
    return (
        <div className="card">
            <div className="flex item' justify-between">
                <h5 className="text-lg">Income Sources</h5>

                <button className="card-btn" onClick={onDowload}>
                    <LuDownload className="text-base" />Download
                </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2">
                {transactions?.map((income) => (
                    <TransactionInfoCard
                        amount={income?.amount}
                        date={moment(income?.date).format('Do MMM YYYY')}
                        key={income?._id}
                        title={income?.source}
                        icon={income.icon}
                        type={'income'}
                        onDelete={() => onDelete(income._id)}
                    />
                ))}
            </div>
        </div>
    )
}
export default IncomeList