const NotificationToast = ({ notification }) => {
  if (!notification) return null;

  return (
    <div
      className={`fixed top-5 right-5 z-50 px-6 py-3 rounded-lg shadow-2xl text-white transition-all duration-500 ${
        notification.type === "error" ? "bg-red-500" : "bg-green-500"
      }`}
    >
      {notification.msg}
    </div>
  );
};

export default NotificationToast;
