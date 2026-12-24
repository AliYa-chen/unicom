import { Switch } from "@/components/liquid-glass/controls/Switch";

export default function PreferenceSwitch({ label, description, checked, onChange }) {
  return (
    <div className="settings-preference-row border-t border-zinc-200/70 pt-3 first:border-0 first:pt-0 dark:border-white/10">
      <Switch
        checked={checked}
        onChange={onChange}
        label={label}
        description={description}
        labelSide="left"
      />
    </div>
  );
}
