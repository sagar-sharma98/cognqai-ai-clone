function FeatureIconBadge({
  iconUrl,
  sizeClassName = "h-[44px] w-[44px]",
  shapeClassName = "rounded-full",
  iconClassName,
}) {
  return (
    <div
      className={`flex ${sizeClassName} ${shapeClassName} items-center justify-center bg-[#794CFA] text-white`}
    >
      <img
        src={iconUrl}
        alt=""
        aria-hidden="true"
        className={iconClassName}
        referrerPolicy="no-referrer"
      />
    </div>
  );
}

export default FeatureIconBadge;
