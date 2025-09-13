import { useEffect, useState } from "react"
import DashboardLayout from "../../components/layouts/DashboardLayout"
import IncomeOverview from "../../components/Income/IncomeOverview"
import { axiosInstance } from "../../utils/axiosinstance"
import { API_PATHS } from "../../utils/apiPaths"
import { useSession } from "@clerk/clerk-react"
import Modal from "../../components/Modal"
import AddIncomeForm from "../../components/Income/AddIncomeForm"
import toast from "react-hot-toast"
import IncomeList from "../../components/Income/IncomeList"
import DeleteAlert from "../../components/DeleteAlert"

const Income = () => {
  const [incomeData, setIncomeData] = useState([])
  const [loading, setLoading] = useState(false)
  const [openAddIncomeModal, setOpenAddIncomeModal] = useState(false)
  const [openDeleteAlert, setOpenDeleteAlert] = useState({
    show: false,
    data: null,
  })
  const { session } = useSession();



  // Get All Income Details
  const fetchIncomeDetails = async () => {
    if (loading) return

    setLoading(true)
    try {
      const token = await session.getToken();



      const response = await axiosInstance.get(`${API_PATHS.INCOME.GET_INCOME}`, {
        headers: {
          token: token // ⚡ ส่งแบบชื่อ 'token'
        },
      })

      if (response.data) {

        setIncomeData(response.data)
      }

    } catch (error) {
      console.log(error);

    } finally {
      setLoading(false)
    }
  }



  // Handle Add Income
  const handleAddIncome = async (income) => {
    const token = await session.getToken();
    const { icon, source, amount, date } = income
    const payload = {
      icon,
      source,
      amount,
      date
    }

    if (!source.trim()) {
      toast.error('Source is require.')
      return
    }
    if (!amount || isNaN(amount) || Number(amount) <= 0) {
      toast.error('Amoutn should be a valid number greater than 0.')
      return
    }
    if (!date) {
      toast.error('Date is not required.')
      return
    }

    setLoading(true)
    try {
      await axiosInstance.post(`${API_PATHS.INCOME.ADD_INCOME}`, payload, {
        headers: {
          token: token // ⚡ ส่งแบบชื่อ 'token'
        },
      })
      setOpenAddIncomeModal(false)
      toast.success('Income added successfully.')
      fetchIncomeDetails()

    } catch (error) {
      toast.error(error.message)    // แค่ข้อความ error
    } finally {
      setLoading(false)
    }
  }

  // Handle Delete Income
  const handleDeleteIncome = async (id) => {
    const token = await session.getToken();



    if (!id) {
      toast.error('not have id')
      return
    }
    setLoading(true)
    try {
      await axiosInstance.delete(`${API_PATHS.INCOME.DELETE_INCOME}/${id}`, {
        headers: {
          token: token // ⚡ ส่งแบบชื่อ 'token'
        },
      })

      setOpenDeleteAlert({ show: false, data: null })
      toast.success("Income detais deleted successfully")
      fetchIncomeDetails()
    } catch (error) {
      toast.error(error.message)
    } finally {
      setLoading(false)
    }


  }

  // Handle Download Income
  const handleDownloadIncome = async () => {
    const token = await session.getToken();

    try {
      const response = await axiosInstance.get(
        `${API_PATHS.INCOME.DOWNLOAD_INCOME}`,
        {
          headers: {
            token: token // ⚡ ส่งแบบชื่อ 'token'
          },
          responseType: 'blob' // ✅ ต้องอยู่ใน config เดียวกัน
        }
      );

      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', 'income_details_All.xlsx');
      document.body.appendChild(link);
      link.click();
      link.parentNode.removeChild(link); // ✅ ใช้ link ไม่ใช่ like
      window.URL.revokeObjectURL(url);

    } catch (error) {
      toast.error(error.message);
    }
  }



  useEffect(() => {
    fetchIncomeDetails()

    return () => { }
  }, [])
  return (
    <DashboardLayout activeMenu={"Income"}>
      <div className="my-5 mx-auto">
        <div className="grid grid-cols-1 gap-6">
          <div className="">
            <IncomeOverview
              transactions={incomeData}
              onAddIncome={() => setOpenAddIncomeModal(true)}
            />
          </div>
        </div>
        <IncomeList
          transactions={incomeData}
          onDelete={(id) => {
            setOpenDeleteAlert({
              show: true,
              data: id
            })
          }}
          onDowload={handleDownloadIncome}
        />

        <Modal
          isOpen={openAddIncomeModal}
          onClose={() => setOpenAddIncomeModal(false)}
          title={'Add Income'}
        >
          <AddIncomeForm
            onAddIncome={handleAddIncome}
          />
        </Modal>

        <Modal
          isOpen={openDeleteAlert.show}
          onClose={() => setOpenDeleteAlert({
            show: false,
            data: null
          })}
          title={'Delete Incom'}
        >
          <DeleteAlert
            content={"Are you sure you want to delete this income detail?"}
            onDelete={() => handleDeleteIncome(openDeleteAlert.data)}
          />

        </Modal>
      </div>

    </DashboardLayout>
  )
}
export default Income