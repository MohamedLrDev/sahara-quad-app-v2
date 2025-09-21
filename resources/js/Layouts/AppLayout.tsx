// App Layout Container Component
interface AppLayoutProps {
    children: React.ReactNode;

}
function AppLayout({ children }: AppLayoutProps) {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* App Container with width constraints */}
      <div className="mx-auto max-w-screen-3xl min-w-80">
        
        <main>
          {children}
        </main>
        
      </div>
    </div>
  );
}
export default AppLayout;