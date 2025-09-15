// Event listener for when the DOM content is fully loaded
document.addEventListener('DOMContentLoaded', () => {
    // Get the current page name from the URL
    const currentPage = window.location.pathname.split('/').pop();

    // Logic for the Home page (index.html)
    if (currentPage === 'index.html' || currentPage === '') {
        renderStories(); // Render user stories
        renderPosts(); // Render user posts feed
        renderTrendingTopics(); // Render trending topics
        renderPeopleYouMayKnow(); // Render people you may know suggestions

        // Event listener for the Create Post button
        const createPostBtn = document.getElementById('create-post-btn');
        createPostBtn.addEventListener('click', createPost);

        // Event listener for the Add Image button in Create Post
        const addImageBtn = document.getElementById('add-image-btn');
        addImageBtn.addEventListener('click', () => {
            // Simulate image upload by setting a flag
            window.addImageToPost = true;
            alert('An image will be added to your post.');
        });

        // Event listener for the Add Feeling/Activity button in Create Post
        const addFeelingBtn = document.getElementById('add-feeling-btn');
        addFeelingBtn.addEventListener('click', () => {
            // Prompt user for feeling/activity and store it
            const feeling = prompt('What are you feeling or doing?');
            if (feeling) {
                window.postFeeling = feeling;
                alert(`Feeling/Activity set to: ${feeling}`);
            }
        });

        // Event listener for the search input on the Home page
        const searchInput = document.getElementById('search-input');
        searchInput.addEventListener('keyup', (event) => {
            if (event.key === 'Enter') {
                searchPosts(searchInput.value);
            }
        });
    }

    // Logic for the Profile page (profile.html)
    if (currentPage === 'profile.html') {
        renderProfile(); // Render user profile header
        renderIntro(); // Render user intro section
        renderProfilePhotos(); // Render user's photos
        renderPosts(true); // Render user's posts on their profile
        renderProfileFriends(); // Render user's friends on their profile

        // Event listener for the Edit Profile button
        const editProfileBtn = document.getElementById('edit-profile-btn');
        editProfileBtn.addEventListener('click', editProfile);
    }

    // Logic for the Friends page (friends.html)
    if (currentPage === 'friends.html') {
        renderFriendRequests(); // Render pending friend requests
        renderFriends(); // Render all friends

        // Event listener for the search friends input
        const searchFriendsInput = document.getElementById('search-friends-input');
        searchFriendsInput.addEventListener('keyup', (event) => {
            searchFriends(searchFriendsInput.value);
        });
    }

    // Logic for the Messages page (messages.html)
    if (currentPage === 'messages.html') {
        renderConversations(); // Render list of conversations
        renderChat(0); // Render the first conversation by default

        // Event listener for the search conversations input
        const searchConversationsInput = document.getElementById('search-conversations-input');
        searchConversationsInput.addEventListener('keyup', (event) => {
            searchConversations(searchConversationsInput.value);
        });
    }

    // Logic for the Notifications page (notifications.html)
    if (currentPage === 'notifications.html') {
        renderNotifications(); // Render all notifications
    }

    // Event listener for the Logout button (common to all pages)
    const logoutBtn = document.querySelector('.logout-btn');
    logoutBtn.addEventListener('click', () => {
        alert('Logged out successfully!');
    });
});

// Dummy data to simulate backend data
const dummyData = {
    posts: [
        {
            author: 'Chris Smith',
            avatar: 'https://i.pravatar.cc/50?u=a042581f4e29026704e',
            content: 'Just enjoying a beautiful day at the park! ☀️ #nature #park #sunnyday',
            image: 'https://picsum.photos/600/400?random=3',
            likes: 15,
            comments: [
                { author: 'Pat Johnson', text: 'Looks amazing!' },
                { author: 'Alex Doe', text: 'I want to go there!' }
            ],
            shares: 2
        },
        {
            author: 'Pat Johnson',
            avatar: 'https://i.pravatar.cc/50?u=a042581f4e29026704f',
            content: 'Loving the new features on this social networking site! Great job to the developers. #webdev #socialmedia',
            image: 'https://picsum.photos/600/400?random=4',
            likes: 25,
            comments: [
                { author: 'Chris Smith', text: 'Totally agree!' }
            ],
            shares: 8
        }
    ],
    profile: {
        username: 'Alex Doe',
        bio: 'Lover of coffee, code, and cats. 🐱‍💻',
        profilePic: 'https://i.pravatar.cc/150?u=a042581f4e29026704d',
        coverPhoto: 'https://picsum.photos/960/300?random=2',
        work: 'Software Engineer at Google',
        education: 'Studied Computer Science at MIT',
        location: 'San Francisco, CA'
    },
    friends: [
        { name: 'Alex Green', avatar: 'https://i.pravatar.cc/60?u=a042581f4e29026704a' },
        { name: 'Jordan Blue', avatar: 'https://i.pravatar.cc/60?u=a042581f4e29026704b' },
        { name: 'Taylor Red', avatar: 'https://i.pravatar.cc/60?u=a042581f4e29026704c' },
        { name: 'Casey White', avatar: 'https://i.pravatar.cc/60?u=a042581f4e29026704d' },
        { name: 'Morgan Black', avatar: 'https://i.pravatar.cc/60?u=a042581f4e29026704e' },
        { name: 'Riley Grey', avatar: 'https://i.pravatar.cc/60?u=a042581f4e29026704f' }
    ],
    friendRequests: [
        { name: 'Sam Brown', avatar: 'https://i.pravatar.cc/60?u=a042581f4e29026704g' },
        { name: 'Jessie Pink', avatar: 'https://i.pravatar.cc/60?u=a042581f4e29026704h' }
    ],
    conversations: [
        {
            friendName: 'Alex Green',
            avatar: 'https://i.pravatar.cc/60?u=a042581f4e29026704a',
            active: true,
            messages: [
                { text: 'Hey, how are you?', sender: 'friend', timestamp: '10:30 AM' },
                { text: 'I am good, thanks! How about you?', sender: 'me', timestamp: '10:31 AM' },
                { text: 'Doing great! Wanna catch up later?', sender: 'friend', timestamp: '10:32 AM' }
            ]
        },
        {
            friendName: 'Jordan Blue',
            avatar: 'https://i.pravatar.cc/60?u=a042581f4e29026704b',
            active: false,
            messages: [
                { text: 'That new movie was awesome!', sender: 'friend', timestamp: 'Yesterday' },
                { text: 'I know, right! I loved it.', sender: 'me', timestamp: 'Yesterday' }
            ]
        }
    ],
    notifications: [
        { text: 'Alex Green liked your post.', type: 'like', read: false, icon: '👍' },
        { text: 'Jordan Blue commented on your post.', type: 'comment', read: false, icon: '💬' },
        { text: 'You have a new friend request from Taylor Red.', type: 'friend_request', read: true, icon: '🧑‍🤝‍🧑' }
    ],
    trendingTopics: ['#javascript', '#webdev', '#coding', '#reactjs', '#nodejs'],
    stories: [
        { name: 'Alex Green', avatar: 'https://i.pravatar.cc/60?u=a042581f4e29026704a' },
        { name: 'Jordan Blue', avatar: 'https://i.pravatar.cc/60?u=a042581f4e29026704b' },
        { name: 'Taylor Red', avatar: 'https://i.pravatar.cc/60?u=a042581f4e29026704c' },
        { name: 'Casey White', avatar: 'https://i.pravatar.cc/60?u=a042581f4e29026704d' },
        { name: 'Morgan Black', avatar: 'https://i.pravatar.cc/60?u=a042581f4e29026704e' },
        { name: 'Riley Grey', avatar: 'https://i.pravatar.cc/60?u=a042581f4e29026704f' }
    ],
    peopleYouMayKnow: [
        { name: 'Sam Brown', avatar: 'https://i.pravatar.cc/60?u=a042581f4e29026704g' },
        { name: 'Jessie Pink', avatar: 'https://i.pravatar.cc/60?u=a042581f4e29026704h' }
    ]
};

/**
 * Creates a new post and adds it to the dummy data, then re-renders the posts.
 */
function createPost() {
    const textarea = document.getElementById('create-post-textarea');
    let content = textarea.value.trim();

    // Prepend feeling/activity if set
    if (window.postFeeling) {
        content = `— is feeling ${window.postFeeling}.\n\n${content}`;
    }

    if (content) {
        const newPost = {
            author: dummyData.profile.username,
            avatar: dummyData.profile.profilePic,
            content: content,
            // Add a random image if the addImageToPost flag is true
            image: window.addImageToPost ? `https://picsum.photos/600/400?random=${Math.random()}` : '',
            likes: 0,
            comments: [],
            shares: 0
        };

        dummyData.posts.unshift(newPost); // Add new post to the beginning of the array
        renderPosts(); // Re-render all posts
        textarea.value = ''; // Clear the textarea
        window.addImageToPost = false; // Reset image flag
        window.postFeeling = null; // Reset feeling/activity
    }
}

/**
 * Filters and renders posts based on a search query.
 * @param {string} query - The search query.
 */
function searchPosts(query) {
    const lowerCaseQuery = query.toLowerCase();
    // Filter posts where content or author includes the search query
    const filteredPosts = dummyData.posts.filter(post => {
        return post.content.toLowerCase().includes(lowerCaseQuery) ||
               post.author.toLowerCase().includes(lowerCaseQuery);
    });
    renderPosts(false, filteredPosts); // Render filtered posts on the home page
}

/**
 * Renders posts to the specified container (user feed or profile posts section).
 * @param {boolean} profilePage - True if rendering for the profile page, false for home page.
 * @param {Array} postsToRender - The array of posts to render.
 */
function renderPosts(profilePage = false, postsToRender = dummyData.posts) {
    const feed = document.querySelector('.user-feed');
    const postsSection = document.querySelector('.posts-section');
    // Determine the correct container based on the page
    const container = profilePage ? postsSection : feed;

    if (container) {
        const h2 = container.querySelector('h2'); // Preserve existing heading if any
        container.innerHTML = ''; // Clear existing content
        if(h2) container.appendChild(h2); // Re-add heading

        postsToRender.forEach((post, index) => {
            const postElement = document.createElement('div');
            postElement.className = 'post';
            let commentsHTML = '';
            // Generate HTML for comments
            post.comments.forEach(comment => {
                commentsHTML += `<div class="comment"><span class="author">${comment.author}</span>${comment.text}</div>`;
            });

            // Construct the post HTML
            postElement.innerHTML = `
                <div class="post-header">
                    <img src="${post.avatar}" alt="${post.author}'s avatar">
                    <span class="author">${post.author}</span>
                </div>
                <div class="post-content">
                    <p>${post.content.replace(/\n/g, '<br>')}</p>
                    ${post.image ? `<img src="${post.image}" alt="Post image">` : ''}
                </div>
                <div class="post-actions">
                    <button class="like-btn">Like (${post.likes})</button>
                    <button class="comment-btn">Comment (${post.comments.length})</button>
                    <button class="share-btn">Share (${post.shares})</button>
                </div>
                <div class="comments-section">
                    ${commentsHTML}
                    <form class="add-comment">
                        <input type="text" placeholder="Write a comment...">
                        <button type="submit">Post</button>
                    </form>
                </div>
            `;

            // Add event listener for the Like button
            postElement.querySelector('.like-btn').addEventListener('click', () => {
                post.likes++;
                renderPosts(profilePage, postsToRender); // Re-render to update like count
            });

            // Add event listener for the Add Comment form submission
            postElement.querySelector('.add-comment').addEventListener('submit', (e) => {
                e.preventDefault(); // Prevent default form submission
                const input = e.target.querySelector('input');
                const text = input.value.trim();
                if (text) {
                    post.comments.push({ author: dummyData.profile.username, text: text });
                    renderPosts(profilePage, postsToRender); // Re-render to show new comment
                }
            });

            // Add event listener for the Share button
            postElement.querySelector('.share-btn').addEventListener('click', () => {
                alert('Post shared!');
            });

            container.appendChild(postElement);
        });
    }
}

/**
 * Renders the user profile header.
 */
function renderProfile() {
    const header = document.querySelector('.profile-header');
    if (header) {
        const profile = dummyData.profile;
        header.innerHTML = `
            <img src="${profile.profilePic}" alt="${profile.username}'s profile picture" class="profile-pic">
            <div class="profile-info">
                <h1>${profile.username}</h1>
                <p>${profile.bio}</p>
            </div>
        `;
    }
}

/**
 * Renders the user's intro section on the profile page.
 */
function renderIntro() {
    const introSection = document.querySelector('.intro-section');
    if (introSection) {
        const profile = dummyData.profile;
        introSection.innerHTML = `
            <h2>Intro</h2>
            <ul>
                <li><span class="icon">💼</span> ${profile.work}</li>
                <li><span class="icon">🎓</span> ${profile.education}</li>
                <li><span class="icon">📍</span> ${profile.location}</li>
            </ul>
        `;
    }
}

/**
 * Renders the user's photos on the profile page.
 */
function renderProfilePhotos() {
    const grid = document.querySelector('.profile-photos-grid');
    if (grid) {
        grid.innerHTML = '';
        // Filter posts to get only those with images
        dummyData.posts.forEach(post => {
            if (post.image) {
                const img = document.createElement('img');
                img.src = post.image;
                grid.appendChild(img);
            }
        });
    }
}

/**
 * Enables editing of the user profile information.
 */
function editProfile() {
    const header = document.querySelector('.profile-header');
    const profile = dummyData.profile;

    // Replace profile header with an editable form
    header.innerHTML = `
        <div class="profile-edit-form">
            <input type="text" id="edit-username" value="${profile.username}">
            <textarea id="edit-bio">${profile.bio}</textarea>
            <button id="save-profile-btn">Save</button>
        </div>
    `;

    // Add event listener for the Save button
    document.getElementById('save-profile-btn').addEventListener('click', saveProfile);
}

/**
 * Saves the edited user profile information.
 */
function saveProfile() {
    const newUsername = document.getElementById('edit-username').value;
    const newBio = document.getElementById('edit-bio').value;

    // Update dummy data with new values
    dummyData.profile.username = newUsername;
    dummyData.profile.bio = newBio;

    renderProfile(); // Re-render profile header with updated info
}

/**
 * Renders pending friend requests on the Friends page.
 */
function renderFriendRequests() {
    const list = document.querySelector('.friend-requests-list');
    if (list) {
        list.innerHTML = ''; // Clear existing content
        dummyData.friendRequests.forEach((request, index) => {
            const requestElement = document.createElement('div');
            requestElement.className = 'friend-request';
            requestElement.innerHTML = `
                <img src="${request.avatar}" alt="${request.name}'s avatar">
                <span>${request.name}</span>
                <div class="actions">
                    <button class="accept-btn">Accept</button>
                    <button class="decline-btn">Decline</button>
                </div>
            `;

            // Event listener for Accept button
            requestElement.querySelector('.accept-btn').addEventListener('click', () => {
                const acceptedFriend = dummyData.friendRequests.splice(index, 1)[0]; // Remove from requests
                dummyData.friends.push(acceptedFriend); // Add to friends list
                renderFriendRequests(); // Re-render requests
                renderFriends(); // Re-render friends list
            });

            // Event listener for Decline button
            requestElement.querySelector('.decline-btn').addEventListener('click', () => {
                dummyData.friendRequests.splice(index, 1); // Remove from requests
                renderFriendRequests(); // Re-render requests
            });

            list.appendChild(requestElement);
        });
    }
}

/**
 * Renders the list of all friends on the Friends page.
 * @param {Array} friendsToRender - The array of friends to render.
 */
function renderFriends(friendsToRender = dummyData.friends) {
    const grid = document.querySelector('.friends-grid');
    if (grid) {
        grid.innerHTML = ''; // Clear existing content
        friendsToRender.forEach(friend => {
            const friendElement = document.createElement('div');
            friendElement.className = 'friend';
            friendElement.innerHTML = `
                <img src="${friend.avatar}" alt="${friend.name}'s avatar">
                <span>${friend.name}</span>
            `;
            grid.appendChild(friendElement);
        });
    }
}

/**
 * Filters and renders friends based on a search query.
 * @param {string} query - The search query.
 */
function searchFriends(query) {
    const lowerCaseQuery = query.toLowerCase();
    // Filter friends whose name includes the search query
    const filteredFriends = dummyData.friends.filter(friend => {
        return friend.name.toLowerCase().includes(lowerCaseQuery);
    });
    renderFriends(filteredFriends); // Render filtered friends
}

/**
 * Renders the user's friends on their profile page.
 */
function renderProfileFriends() {
    const grid = document.querySelector('.profile-friends-grid');
    if (grid) {
        grid.innerHTML = ''; // Clear existing content
        dummyData.friends.forEach(friend => {
            const friendElement = document.createElement('div');
            friendElement.className = 'friend';
            friendElement.innerHTML = `
                <img src="${friend.avatar}" alt="${friend.name}'s avatar">
                <span>${friend.name}</span>
            `;
            grid.appendChild(friendElement);
        });
    }
}

/**
 * Renders the list of conversations in the messages sidebar.
 * @param {Array} conversationsToRender - The array of conversations to render.
 */
function renderConversations(conversationsToRender = dummyData.conversations) {
    const list = document.querySelector('.conversations-list');
    if (list) {
        list.innerHTML = ''; // Clear existing content
        conversationsToRender.forEach((convo, index) => {
            const convoElement = document.createElement('div');
            convoElement.className = 'conversation';
            convoElement.innerHTML = `
                <img src="${convo.avatar}" alt="${convo.friendName}'s avatar">
                <div>
                    <strong>${convo.friendName}</strong>
                    <p>${convo.messages[convo.messages.length - 1].text}</p>
                </div>
                ${convo.active ? '<div class="active-status"></div>' : ''} <!-- Active status indicator -->
            `;
            // Add event listener to switch to this chat when clicked
            convoElement.addEventListener('click', () => renderChat(index));
            list.appendChild(convoElement);
        });
    }
}

/**
 * Filters and renders conversations based on a search query.
 * @param {string} query - The search query.
 */
function searchConversations(query) {
    const lowerCaseQuery = query.toLowerCase();
    // Filter conversations where friend name includes the search query
    const filteredConversations = dummyData.conversations.filter(convo => {
        return convo.friendName.toLowerCase().includes(lowerCaseQuery);
    });
    renderConversations(filteredConversations); // Render filtered conversations
}

/**
 * Renders the messages for a specific conversation in the chat area.
 * @param {number} convoIndex - The index of the conversation to render.
 */
function renderChat(convoIndex) {
    const chatArea = document.querySelector('.chat-area');
    if (chatArea) {
        const convo = dummyData.conversations[convoIndex];
        const chatHeader = chatArea.querySelector('.chat-header');
        const chatMessages = chatArea.querySelector('.chat-messages');

        // Render chat header
        chatHeader.innerHTML = `
            <img src="${convo.avatar}" alt="${convo.friendName}'s avatar">
            <div class="friend-name">${convo.friendName}</div>
            ${convo.active ? '<div class="active-status"></div>' : ''} <!-- Active status indicator -->
        `;

        let messagesHTML = '';
        // Generate HTML for messages
        convo.messages.forEach(msg => {
            messagesHTML += `
                <div class="message ${msg.sender === 'me' ? 'sent' : 'received'}">
                    <div class="text">${msg.text}</div>
                    <div class="timestamp">${msg.timestamp}</div>
                </div>
            `;
        });
        chatMessages.innerHTML = messagesHTML;

        // Add event listener for sending new messages
        const form = chatArea.querySelector('.send-message-form');
        form.addEventListener('submit', (e) => {
            e.preventDefault(); // Prevent default form submission
            const input = form.querySelector('input');
            const text = input.value.trim();
            if (text) {
                // Add new message to conversation and re-render chat
                convo.messages.push({ text: text, sender: 'me', timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) });
                renderChat(convoIndex);
            }
        });
    }
}

/**
 * Renders notifications on the Notifications page.
 */
function renderNotifications() {
    const container = document.querySelector('.notifications-container');
    if (container) {
        container.innerHTML = ''; // Clear existing content
        // Separate read and unread notifications
        const unreadNotifications = dummyData.notifications.filter(n => !n.read);
        const readNotifications = dummyData.notifications.filter(n => n.read);

        // Render unread notifications
        if (unreadNotifications.length > 0) {
            container.innerHTML += '<h3>New</h3>';
            unreadNotifications.forEach(notification => {
                container.appendChild(createNotificationElement(notification));
            });
        }

        // Render read notifications
        if (readNotifications.length > 0) {
            container.innerHTML += '<h3>Earlier</h3>';
            readNotifications.forEach(notification => {
                container.appendChild(createNotificationElement(notification));
            });
        }
    }
}

/**
 * Creates a single notification HTML element.
 * @param {object} notification - The notification object.
 * @returns {HTMLElement} The created notification element.
 */
function createNotificationElement(notification) {
    const notificationElement = document.createElement('div');
    notificationElement.className = 'notification';
    // Add 'unread' class if notification is unread
    if (!notification.read) {
        notificationElement.classList.add('unread');
    }
    notificationElement.innerHTML = `
        <div class="icon">${notification.icon}</div>
        <div>${notification.text}</div>
    `;
    // Mark notification as read when clicked
    notificationElement.addEventListener('click', () => {
        notification.read = true;
        renderNotifications(); // Re-render to update status
    });
    return notificationElement;
}

/**
 * Renders trending topics on the Home page.
 */
function renderTrendingTopics() {
    const trendingTopics = document.querySelector('.trending-topics');
    if (trendingTopics) {
        trendingTopics.innerHTML = '<h2>Trending Topics</h2>';
        const list = document.createElement('ul');
        dummyData.trendingTopics.forEach(topic => {
            const item = document.createElement('li');
            item.innerHTML = `<a href="#">${topic}</a>`;
            list.appendChild(item);
        });
        trendingTopics.appendChild(list);
    }
}

/**
 * Renders people you may know suggestions on the Home page.
 */
function renderStories() {
    const grid = document.querySelector('.stories-grid');
    if (grid) {
        grid.innerHTML = '';
        dummyData.stories.forEach(story => {
            const storyElement = document.createElement('div');
            storyElement.className = 'story';
            storyElement.innerHTML = `
                <img src="${story.avatar}" alt="${story.name}'s story">
                <span>${story.name}</span>
            `;
            grid.appendChild(storyElement);
        });
    }
}

/**
 * Renders people you may know suggestions on the Home page.
 */
function renderPeopleYouMayKnow() {
    const list = document.querySelector('.people-you-may-know');
    if (list) {
        list.innerHTML = '<h2>People You May Know</h2>';
        dummyData.peopleYouMayKnow.forEach(person => {
            const personElement = document.createElement('div');
            personElement.className = 'person';
            personElement.innerHTML = `
                <img src="${person.avatar}" alt="${person.name}'s avatar">
                <div>
                    <strong>${person.name}</strong>
                </div>
                <button class="add-friend-btn">Add Friend</button>
            `;
            list.appendChild(personElement);
        });
    }
}
