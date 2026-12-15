interface CohortMember {
  name: string;
  location: string;
  goals: string[];
  githubUrl?: string;
}

const me: CohortMember = {
  name: "Abdiwadud Suleiman",
  location: "Thika, Kenya",
  goals: ["Build full-stack web apps", "Master TypeScript"],
  githubUrl: "https://github.com"
};

function introduce(member: CohortMember): string {
  return `Hi, I'm ${member.name} from ${member.location}, and my goals are to ${member.goals.join(" and ")}.`;
}

console.log(introduce(me));
