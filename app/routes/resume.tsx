import {Link, useNavigate, useParams} from "react-router";
import {useEffect, useState} from "react";
import {usePuterStore} from "~/lib/puter";
import Summary from "~/components/Summary";
import Details from "~/components/Details";
import ATS from "~/components/ATS";


export const meta=()=>([
    {title:"Resumind | Review"},
    {name:'description',description:"Detailed overview of your resume"},
])

const Resume = () => {
    const {id} = useParams();
    const {auth,isLoading,kv,fs} = usePuterStore()
    const [imageUrl,setImageUrl] = useState<string|null>()
    const [resumeUrl,setResumeUrl] = useState<string|null>()
    const [feedback,setFeedback] = useState<Feedback|null>(null)
    const navigate = useNavigate()

    useEffect(()=>{
       if(!isLoading && !auth.isAuthenticated) navigate(`/auth?.next=resume/${id}`)
    },[isLoading])


    useEffect(()=>{
        const loadResume = async()=>{
            const resume = await kv.get(`resume:${id}`)
            if(!resume) return

            const data = JSON.parse(resume)

            const resumeBlob = await fs.read(data.resumePath)
            if(!resumeBlob) return
            const pdfBlob = new Blob([resumeBlob],{type: "application/pdf"})
            const resumeUrl = URL.createObjectURL(pdfBlob)
            setResumeUrl(resumeUrl)


            const imageBlob = await fs.read(data.imagePath)
            if(!imageBlob) return
            const imageURl = URL.createObjectURL(imageBlob)
            setImageUrl(imageURl)
            setFeedback(data.feedback)
        }

        loadResume()

        return () => {
            if (resumeUrl) URL.revokeObjectURL(resumeUrl);
            if (imageUrl) URL.revokeObjectURL(imageUrl);
        };
    },[id])
    return (
        <main className ="!pt-0">
            <nav className='resume-nav'>
                <Link to="/" className="back-button">
                    <img src="/icons/back.svg" alt="back-btn" className="w-2.5 h-2.5"/>
                    <span className="text-gray-800 text-sm font-semibold">
                    Back to homepage
                    </span>
                </Link>
            </nav>
            <div className="flex flex-row w-full max-lg:flex-col-reverse">
                <section className="feedback-section bg-[url('/images/bg-small.svg)] bg-cover h-screen sticky top-0 items-center justify-center" >
                    {imageUrl && resumeUrl &&
                        <div className="animate-in fade-in duration-1000 gradient-border max-sm:m-0 h-[90%] max-w-2xl:h-fit w-fit">
                            <a href={resumeUrl} target="_blank" rel="noopener noreferrer">
                                <img
                                    src={imageUrl}
                                    alt="image"
                                    className="w-full h-full object-contain rounded-2xl"
                                    title="resume"

                                />
                            </a>
                        </div>

                    }

                </section>
                <section className="feedback-section">
                    <h2 className="text-4xl font-bold !text-black">Resume Review</h2>
                    {
                        feedback?(
                            <div className="flex flex-col gap-8 animate-in fade-in duration-1000">
                              <Summary feedback={feedback} />
                              <ATS score={feedback.ATS.score||0} suggestions={feedback.ATS.tips||[]} />
                              <Details feedback={feedback} />
                            </div>
                        ):(
                            <img src="/images/resume-scan-2.gif" alt="gif" className="w-full "/>
                        )
                    }
                </section>
            </div>
        </main>
    )
}
export default Resume


//max-lg dene ka matalb h 1023 pixel tak flex-col-reverse chalega otherwise flex flex-row w-full apply hoga