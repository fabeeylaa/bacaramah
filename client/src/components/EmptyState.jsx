import Icon from './Icon.jsx';

export default function EmptyState({ icon = 'box', title, description, action }) {
  return (
    <div className="rounded-[24px] border border-navyLine bg-page p-5 text-center">
      <div className="mx-auto mb-3 grid h-12 w-12 place-items-center rounded-full bg-navyTint text-navy">
        <Icon name={icon} size={24} />
      </div>
      <h3 className="text-base font-bold text-navy">{title}</h3>
      <p className="mt-1 text-sm text-textSecondary">{description}</p>
      {action ? <div className="mt-4">{action}</div> : null}
    </div>
  );
}
