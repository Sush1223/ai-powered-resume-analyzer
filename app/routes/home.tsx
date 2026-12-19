import type { Route } from "./+types/home";
import Navbar from "~/components/Navbar";
import LogoutButton from "~/components/LogoutButton";
import ResumeCard from "~/components/ResumeCard";
import {usePuterStore} from "~/lib/puter";
import {Link, useNavigate} from "react-router";
import {useEffect, useState} from "react";


export function meta({}: Route.MetaArgs) {
  return [
    { title: "ResumeAI" },
    { name: "description", content: "FULLY AI POWERED" },
  ];
}

export default function Home() {
  const {auth,kv} = usePuterStore()
  const [resumes,setResumes] = useState<Resume[]>([])
  const navigate  = useNavigate();
  const[loadingResume,setLoadingResume] = useState<boolean>(false);


  useEffect(()=>{
    if(!auth.isAuthenticated) navigate('/auth?next=/')
  },[auth.isAuthenticated])

  useEffect(()=>{
    const loadResumes =async ()=>{
      setLoadingResume(true);

      const resumes = (await kv.list('resume:*',true)) as KVItem[]

      const parsedResumes=resumes?.map((resume)=>(
          JSON.parse(resume.value)as Resume
      ))

      console.log(parsedResumes,"parsedd");
      setResumes(parsedResumes||[])
      setLoadingResume(false);
    }

    loadResumes()
  },[])

  return <main className="bg-[url('/images/bg-main.svg')] bg-cover">
    <Navbar actions={<LogoutButton />} />
    <section className="main-section">
      <div className="page-heading py-16">
        <h1>Track Your Applications & Resume Ratings</h1>
        {!loadingResume && resumes?.length===0 ? (
            <h2>No resumes found. Upload your first resume to get feedback. </h2>
        ):(
            <h2>Review Your submissions and check AI-Powered feedback </h2>
        )}

      </div>
      {loadingResume && (
          <div className="flex flex-col items-center justify-center">
            <img src="/images/resume-scan.gif" className="w-[200px]"/>
          </div>
      )}
    {!loadingResume && resumes.length >0 &&(
        <div className="resumes-section">
          {resumes.map((resume)=>(
             <ResumeCard key={resume.id} resume={resume} />
          ))}
        </div>
    )}

      {!loadingResume &&  resumes?.length===0 &&(
           <div className="flex flex-col items-center justify-center mt-4 gap-4">
             <Link to="/upload" className="primary-button w-fit text-xl font-semibold">Upload Resume</Link>
           </div>
      )}
    </section>
  </main>
}
