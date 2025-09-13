import Income from "../models/Income.js"
import xlsx from 'xlsx'

export const addIncome = async (req, res) => {
    const userId = req.userId


    try {
        const { icon, source, amount, date } = req.body

        if (!icon || !source || !amount || !date) {
            return res.status(400).json({ message: 'All fields are required' })
        }

        const newIncome = new Income({
            userId,
            icon,
            source,
            amount,
            date: new Date(date)
        })

        await newIncome.save()
        res.status(200).json(newIncome)
    } catch (error) {
        console.error(error)
        res.status(500).json({ message: 'Server error' })
    }
}


export const getAllIncome = async (req, res) => {
    const userId = req.userId
    try {
        const income = await Income.find({ userId }).sort({ data: -1 })
        res.json(income)

    } catch (error) {
        console.error(error)
        res.status(500).json({ message: 'Server error' })
    }
}

export const deleteIncome = async (req, res) => {
    try {
        const remove = await Income.findByIdAndDelete(req.params.id)
        res.status(201).json({ message: 'delete successfullly', remove })
    } catch (error) {
        console.error(error)
        res.status(500).json({ message: 'Server error' })
    }
}
export const downloadIncomeExcel = async (req, res) => {
    const userId = req.userId;
    try {
        const income = await Income.find({ userId }).sort({ date: -1 });

        const data = income.map(item => ({
            Source: item.source,
            Amount: item.amount,
            Date: item.date
        }));

        const wb = xlsx.utils.book_new();
        const ws = xlsx.utils.json_to_sheet(data);
        xlsx.utils.book_append_sheet(wb, ws, "Income");

        const buffer = xlsx.write(wb, { type: 'buffer', bookType: 'xlsx' });

        res.setHeader('Content-Disposition', 'attachment; filename=income_details.xlsx');
        res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
        res.send(buffer);

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};
