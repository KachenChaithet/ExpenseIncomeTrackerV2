import moment from "moment";

export const addThousandsSeparator = (num) => {
  if (num == null || isNaN(num)) return '';

  const [integerPart, fractionalPart] = num.toString().split('.');

  // ใส่ comma ทุก 3 หลัก
  const formattedInteger = integerPart.replace(/\B(?=(\d{3})+(?!\d))/g, ',');

  return fractionalPart ? `${formattedInteger}.${fractionalPart}` : formattedInteger;
};


export const prepareExpenseBarChartData = ({ data = [] }) => {
  const today = moment()
  const thirtyDaysAgo = moment().subtract(30, 'days')

  // กรองเฉพาะข้อมูล 30 วันล่าสุด
  const filtered = data.filter(item => {
    const date = moment(item?.date)
    return date.isBetween(thirtyDaysAgo, today, 'day', '[]')
  })

  // รวมตามวัน (หรือเดือนถ้าอยาก group รายเดือน)
  const grouped = filtered.reduce((acc, item) => {
    const month = moment(item?.date).format('Do MMM') // เช่น 5th Sep
    const amount = Number(item?.amount) || 0

    if (!acc[month]) {
      acc[month] = 0
    }
    acc[month] += amount
    return acc
  }, {})

  // แปลงเป็น array ใช้กับ chart
  const chartData = Object.entries(grouped).map(([month, amount]) => ({
    month,
    amount,
  }))

  return chartData
}

export const prepareIncomeBarChartData = ({ data = [] }) => {
  const grouped = data.reduce((acc, item) => {
    const month = moment(item?.date).format('MMM YYYY')
    const amount = Number(item?.amount) || 0
    const source = item?.source || 'Unknown'

    if (!acc[month]) {
      acc[month] = { amount: 0, sources: [] }
    }

    acc[month].amount += amount
    acc[month].sources.push(source)

    return acc
  }, {})

  const chartData = Object.entries(grouped).map(([month, { amount, sources }]) => ({
    month,
    amount,
    sources, // array ของ source ทั้งหมดในเดือนนั้น
  }))

  return chartData
}

export const prepareExpenseLineChartData = ({ data = [] }) => {
  const sortedData = [...data].sort((a, b) => new Date(a.date) - new Date(b.date))

  const chartData = sortedData.map((item) => ({
    month: moment(item?.date).format('Do MMM'),
    amount: item?.amount,
    category: item?.category
  }))

  return chartData
}