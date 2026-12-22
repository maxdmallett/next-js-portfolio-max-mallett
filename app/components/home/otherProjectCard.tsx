import PillList from "../pillList"
import { Project } from "../../data/projects"

const OtherProjectCard = (props: Project) => {
    return (
        <li>
            <div className='flex flex-col h-full bg-primary-900 bg-opacity-30 p-8 sm:p-10'>
                <h6 className='text-white mb-3'>
                    {props.title}
                </h6>
                <p className='text-md text-white text-opacity-50 mb-4'>
                    {props.shortDescription}
                </p>
                <div className='flex justify-between align-bottom'>
                    <PillList pills={props.skills}/>
                </div>
            </div>
        </li>
    )
}

export default OtherProjectCard