import Expense from "../models/Expense.js"
import xlsx from 'xlsx'



export const addExpense = async (req, res) => {
    try {
        const userId = req.userId
        if (!userId) {
            return res.json({ message: 'not found userId' })
        }

        const { icon, category, amount, date } = req.body
        console.log(icon, category, amount, date, userId);
        if (!icon || !category || !amount || !date) {
            return res.json({ message: 'All fields are required' })
        }

        const newExpense = new Expense({
            userId,
            icon,
            category,
            amount,
            date: new Date(date)
        })


        await newExpense.save()
        res.status(201).json(newExpense)
    } catch (error) {
        console.log(error);
        res.status(500).json("server error")

    }
}
export const getAllExpense = async (req, res) => {
    try {
        const userId = req.userId

        const response = await Expense.find({ userId }).sort({ date: -1 })
        res.json(response)

    } catch (error) {
        console.log(error);
        res.status(500).json("server error")
    }
}

export const downloadExpenseExcel = async (req, res) => {
    try {
        const userId = req.userId;
        const expense = await Expense.find({ userId }).sort({ date: -1 });

        // เตรียมข้อมูลสำหรับ export
        const data = expense.map((item) => ({
            Icon: item.icon,
            Category: item.category,
            Amount: item.amount,
            Date: item.date.toISOString().split("T")[0], // ให้แสดงแค่ YYYY-MM-DD
        }));

        // สร้าง workbook และ worksheet
        const wb = xlsx.utils.book_new();
        const ws = xlsx.utils.json_to_sheet(data);
        xlsx.utils.book_append_sheet(wb, ws, "Expense");

        // แปลง workbook เป็น buffer
        const buffer = xlsx.write(wb, { type: "buffer", bookType: "xlsx" });

        // ตั้งค่า header สำหรับการดาวน์โหลด
        res.setHeader(
            "Content-Disposition",
            "attachment; filename=expenses.xlsx"
        );
        res.setHeader(
            "Content-Type",
            "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
        );

        // ส่งไฟล์ออกไป
        res.send(buffer);
    } catch (error) {
        console.error("Error generating Excel file:", error);
        res.status(500).json({ message: "Failed to download expense data" });
    }
};


export const deleteExpense = async (req, res) => {
    try {
        const id = req.params.id
        const remove = await Expense.findByIdAndDelete(id)
        res.json({ message: 'delete successfully', remove },)
    } catch (error) {
        console.log(error);
        res.status(500).json("server error")
    }
}
