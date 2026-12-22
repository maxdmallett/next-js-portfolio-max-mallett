import Image from 'next/image';
import PillList from '../pillList';
import { Project } from '../../data/projects';

const ProjectCard = (props: Project) => {
    return (
        <li className="flex flex-col lg:flex-row">
            <div className="w-full lg:w-1/3 mr-5 lg:mr-10 mb-4 lg:mb-0">
                <div className="block rounded-md overflow-hidden border-2 border-slate-100/50">
                    <Image
                        src={
                            props.thumbnailImageUrl
                                ? props.thumbnailImageUrl
                                : '/images/project-thumbnail-placeholder.png'
                        }
                        alt={props.title}
                        width={400}
                        height={300}
                    />
                </div>
            </div>

            <div className="w-full lg:w-2/3">
                <h3 className="text-white text-xl mb-2 lg:mb-2 font-medium">
                    {props.title}
                </h3>
                <p className="text-md text-white text-opacity-50 mb-4">
                    {props.shortDescription}
                </p>
                <PillList pills={props.skills} />
            </div>
        </li>
    );
};

export default ProjectCard;
