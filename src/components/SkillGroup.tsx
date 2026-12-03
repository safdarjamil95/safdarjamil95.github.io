type SkillGroupProps = {
  group: {
    title: string;
    items: string[];
  };
};

export function SkillGroup({ group }: SkillGroupProps) {
  return (
    <div>
      <h4>{group.title}</h4>
      <p>{group.items.join(", ")}</p>
    </div>
  );
}
