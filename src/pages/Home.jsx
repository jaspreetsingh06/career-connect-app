import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Card from '../components/Card'

const API_URL = import.meta.env.VITE_API_URL

const Home = () => {
  const [jobs, setJobs] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(()=> {
    async function fetchJobs(){
      try{
        const res = await fetch(`${API_URL}/api/jobs`)
        if(!res.ok) throw new Error('Failed to load Jobs')
        const data = await res.json()
        setJobs(data)
      }catch(err){
        setError(err.message)
      }finally{
        setLoading(false)
      }
    }

    fetchJobs()
  },[])

  return (
    <div>
      {/* Hero */}
      <div className='flex flex-col md:flex-row gap-8 md:gap-10 px-4 md:px-20 pt-8 md:pt-14'>
        <div className='w-full md:w-1/2'>
          <h1 className='font-bold text-3xl sm:text-5xl'>Find Your Dream Job</h1>
          <p className='pt-5 font-semibold max-w-lg text-gray-600'>
            Discover jobs from top companies and apply in minutes.
          </p>
        </div>

        <div className='w-full md:w-1/2'>
          <div className='flex items-center gap-2'>
            <input
              className='border-2 py-3 px-5 w-full rounded-2xl outline-0 border-gray-600'
              type='text'
              placeholder='Search jobs, skills...'
            />
            <Link
              to='/jobs'
              className='bg-[#020617] text-white px-4 py-3 whitespace-nowrap font-semibold rounded-2xl active:scale-95'
            >
              Browse Jobs
            </Link>
          </div>

          <div className='font-bold text-[#033341] pt-8 text-lg sm:text-xl'>
            <h3>10,000+ Jobs</h3>
            <h3>500+ Companies</h3>
            <h3>2000+ Candidates Hired</h3>
          </div>
        </div>
      </div>

      {/* Featured Jobs */}
      <section>
        <h1 className='font-bold text-2xl sm:text-3xl px-4 md:px-20 pt-10'>Featured Jobs</h1>
        {loading ?
         ( <p className='p-6 text-center'>Loading Jobs...</p> )
         : error ? ( <p className='p-6 text-red-500 '>{error}</p> )
         : (<div className='flex flex-wrap gap-6 md:gap-10 justify-center md:justify-start px-4 md:px-20 py-10'>
          {jobs.slice(0, 4).map((elem) => (
            <Card
              key={elem._id}
              id={elem._id}
              logo={elem.logo}
              company={elem.companyName}
              time={elem.time}
              post={elem.post}
              tag1={elem.tag1}
              tag2={elem.tag2}
              pay={elem.pay}
              location={elem.location}
            />
          ))}
        </div>)
         }
        
        
      </section>
    </div>
  )
}

export default Home