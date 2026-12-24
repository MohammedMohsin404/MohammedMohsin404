import IconTitle from "./IconTitle"
import ResumeItem from "./ResumeItem"
import { FaGraduationCap, FaNetworkWired } from "react-icons/fa"
import ResumeSkeleton from "./ResumeSkeleton"
import resumeOperations from "../../graphqlOperations/resume"
import { ExperienceData } from "../../types"
import { useQuery } from "@apollo/client"
import { useMemo } from "react"
import { resumeData } from "../../data"
import { hasGraphqlConfig } from "../../apollo-client"

interface ExperienceQuery {
  resumes: ExperienceData[]
}

export default function MyResume() {
  const { data, error } = useQuery<ExperienceQuery>(
    resumeOperations.Queries.getExperience,
    { skip: true } // portfolio content is maintained in data.ts
  )

  const resumes = data?.resumes?.length ? data.resumes : resumeData

  const filteredData = useMemo<
    [ExperienceData[], ExperienceData[]] | undefined
  >(() => {
    if (resumes.length === 0) return undefined
    const experience: ExperienceData[] = []
    const education: ExperienceData[] = []
    resumes.forEach((r) => {
      if (r.experience) {
        experience.push(r)
      } else {
        education.push(r)
      }
    })
    return [experience, education]
  }, [resumes])

  if (error) console.log(error)

  return (
    <ul className="grid sm:grid-cols-2 grid-cols-1">
      <li className="py-8 px-12">
        <IconTitle title="experience" Icon={FaNetworkWired} />

        {filteredData === undefined ? (
          <>
            <ResumeSkeleton border />
            <ResumeSkeleton border />
            <ResumeSkeleton />
          </>
        ) : (
          filteredData[0].map((r, idx) => (
            <ResumeItem
              key={r.id}
              resume={r}
              border={idx !== filteredData[0].length - 1}
            />
          ))
        )}
      </li>

      <li className="py-8 px-12 relative vCustomLine sm:before:block before:hidden before:left-0">
        <IconTitle title="education" Icon={FaGraduationCap} />

        {filteredData === undefined ? (
          <>
            <ResumeSkeleton border />
            <ResumeSkeleton border />
            <ResumeSkeleton />
          </>
        ) : (
          filteredData[1].map((r, idx) => (
            <ResumeItem
              key={r.id}
              resume={r}
              border={idx !== filteredData[1].length - 1}
            />
          ))
        )}
      </li>
    </ul>
  )
}
