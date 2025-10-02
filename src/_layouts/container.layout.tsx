interface ContainerProps {
  children: React.ReactNode;
  className?: string
}

const Container: React.FC<ContainerProps> = ({
  children,
  className
}) => {
  return (
    <div
      className={`bg-gradient-to-r from-[#FFE9E9] to-[#BDD2E6] max-h-screen h-screen overflow-auto ${className}`}
    >
      {children}
    </div>
  );
};

export default Container
