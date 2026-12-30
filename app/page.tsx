import type {Metadata} from 'next';
import {HomeExperience} from './experience';
import TeamFilm from "./TeamFilm";

export const metadata:Metadata={title:"Business Development Rep",description:"Turn scattered market signals into a focused next conversation. Dedicated business development support for the research, account context, and follow-through behind your growth.",alternates:{canonical:"/"}};
export default function Page(){return <><HomeExperience/>
<TeamFilm page="home" /></>}
