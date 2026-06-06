function Avatar({ avatarUrl, name, size = 'medium' }) {
  // Get initials from name
  const getInitials = (fullName) => {
    const names = fullName.trim().split(' ');
    if (names.length >= 2) {
      return (names[0][0] + names[names.length - 1][0]).toUpperCase();
    }
    return names[0][0].toUpperCase();
  };

  const initials = getInitials(name);
  const isLarge = size === 'large';
  
  return (
    <div className={isLarge ? 'avatar-container-large' : 'avatar-container'}>
      {avatarUrl ? (
        <img 
          src={avatarUrl} 
          alt={name}
          className={isLarge ? 'avatar-image-large' : 'avatar-image'}
        />
      ) : (
        <div className={isLarge ? 'avatar-initials-large' : 'avatar-initials'}>
          {initials}
        </div>
      )}
    </div>
  );
}

export default Avatar;
