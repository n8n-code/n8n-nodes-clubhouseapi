import type { INodeProperties } from 'n8n-workflow';

export const defaultDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					]
				}
			},
			"options": [
				{
					"name": "POST Call Phone Number Auth",
					"value": "POST Call Phone Number Auth",
					"action": "Call phone number auth.",
					"description": "Call phone number auth.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/call_phone_number_auth"
						}
					}
				},
				{
					"name": "GET Check For Update",
					"value": "GET Check For Update",
					"action": "Clubhouse uses this to check for updates when app is not installed from App Store (eg TestFlight)",
					"description": "Clubhouse uses this to check for updates when app is not installed from App Store (eg TestFlight)",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/check_for_update"
						}
					}
				},
				{
					"name": "POST Check Waitlist Status",
					"value": "POST Check Waitlist Status",
					"action": "checks waitlist status.",
					"description": "checks waitlist status.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/check_waitlist_status"
						}
					}
				},
				{
					"name": "POST Complete Phone Number Auth",
					"value": "POST Complete Phone Number Auth",
					"action": "Call phone number auth.",
					"description": "Call phone number auth.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/complete_phone_number_auth"
						}
					}
				},
				{
					"name": "POST Create Channel",
					"value": "POST Create Channel",
					"action": "creates a channel",
					"description": "creates a channel",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/create_channel"
						}
					}
				},
				{
					"name": "POST Follow",
					"value": "POST Follow",
					"action": "follows a user",
					"description": "follows a user",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/follow"
						}
					}
				},
				{
					"name": "GET Get Actionable Notifications",
					"value": "GET Get Actionable Notifications",
					"action": "get actionable notifications (the bell again)",
					"description": "get actionable notifications (the bell again)",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/get_actionable_notifications"
						}
					}
				},
				{
					"name": "GET Get All Topics",
					"value": "GET Get All Topics",
					"action": "gets all topics.",
					"description": "gets all topics.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/get_all_topics"
						}
					}
				},
				{
					"name": "GET Get Channels",
					"value": "GET Get Channels",
					"action": "get all channels",
					"description": "get all channels",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/get_channels"
						}
					}
				},
				{
					"name": "POST Get Club",
					"value": "POST Get Club",
					"action": "gets club by id",
					"description": "gets club by id",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/get_club"
						}
					}
				},
				{
					"name": "POST Get Clubs For Topic",
					"value": "POST Get Clubs For Topic",
					"action": "looks up clubs by topic.",
					"description": "looks up clubs by topic.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/get_clubs_for_topic"
						}
					}
				},
				{
					"name": "POST Get Create Channel Targets",
					"value": "POST Get Create Channel Targets",
					"action": "is fetched when you tap Create Room",
					"description": "is fetched when you tap Create Room",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/get_create_channel_targets"
						}
					}
				},
				{
					"name": "GET Get Events",
					"value": "GET Get Events",
					"action": "the Upcoming for You page",
					"description": "the Upcoming for You page",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/get_events"
						}
					}
				},
				{
					"name": "POST Get Following",
					"value": "POST Get Following",
					"action": "get a list of the users and clubs that this user is following. Returned users have bios truncated to ~80 characters.",
					"description": "get a list of the users and clubs that this user is following. Returned users have bios truncated to ~80 characters.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/get_following"
						}
					}
				},
				{
					"name": "GET Get Notifications",
					"value": "GET Get Notifications",
					"action": "get notifications (the bell icon)",
					"description": "get notifications (the bell icon)",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/get_notifications"
						}
					}
				},
				{
					"name": "POST Get Online Friends",
					"value": "POST Get Online Friends",
					"action": "gets online friends on the app homepage.",
					"description": "gets online friends on the app homepage.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/get_online_friends"
						}
					}
				},
				{
					"name": "POST Get Profile",
					"value": "POST Get Profile",
					"action": "looks up user profile by ID.",
					"description": "looks up user profile by ID.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/get_profile"
						}
					}
				},
				{
					"name": "POST Get Release Notes",
					"value": "POST Get Release Notes",
					"action": "gets release notes.",
					"description": "gets release notes.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/get_release_notes"
						}
					}
				},
				{
					"name": "GET Get Settings",
					"value": "GET Get Settings",
					"action": "get notification settings",
					"description": "get notification settings",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/get_settings"
						}
					}
				},
				{
					"name": "POST Get Suggested Club Invites",
					"value": "POST Get Suggested Club Invites",
					"action": "find users to invite to clubs based on phone number",
					"description": "find users to invite to clubs based on phone number",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/get_suggested_club_invites"
						}
					}
				},
				{
					"name": "GET Get Suggested Follows All",
					"value": "GET Get Suggested Follows All",
					"action": "gets suggested follows during signup",
					"description": "gets suggested follows during signup",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/get_suggested_follows_all"
						}
					}
				},
				{
					"name": "POST Get Suggested Follows Friends Only",
					"value": "POST Get Suggested Follows Friends Only",
					"action": "find people to follow by uploading contacts during signup",
					"description": "find people to follow by uploading contacts during signup",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/get_suggested_follows_friends_only"
						}
					}
				},
				{
					"name": "POST Get Suggested Follows Similar",
					"value": "POST Get Suggested Follows Similar",
					"action": "find similar users. (The Sparkles button on Clubhouse's profile page)",
					"description": "find similar users. (The Sparkles button on Clubhouse's profile page)",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/get_suggested_follows_similar"
						}
					}
				},
				{
					"name": "POST Get Suggested Invites",
					"value": "POST Get Suggested Invites",
					"action": "find users to invite based on phone number.",
					"description": "(also see https://zerforschung.org/posts/clubhouse-telefonnummern-en/ for @zerforschung's analysis of the privacy implications of this API)",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/get_suggested_invites"
						}
					}
				},
				{
					"name": "POST Get Suggested Speakers",
					"value": "POST Get Suggested Speakers",
					"action": "gets suggested users when you start a private room",
					"description": "gets suggested users when you start a private room",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/get_suggested_speakers"
						}
					}
				},
				{
					"name": "POST Get Topic",
					"value": "POST Get Topic",
					"action": "looks up topic by ID.",
					"description": "looks up topic by ID.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/get_topic"
						}
					}
				},
				{
					"name": "GET Get Users For Topic",
					"value": "GET Get Users For Topic",
					"action": "looks up users by topic.",
					"description": "looks up users by topic.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/get_users_for_topic"
						}
					}
				},
				{
					"name": "GET Get Welcome Channel",
					"value": "GET Get Welcome Channel",
					"action": "called during signup",
					"description": "called during signup",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/get_welcome_channel"
						}
					}
				},
				{
					"name": "POST Invite From Waitlist",
					"value": "POST Invite From Waitlist",
					"action": "wave to another user on the waitlist to give them access",
					"description": "wave to another user on the waitlist to give them access",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/invite_from_waitlist"
						}
					}
				},
				{
					"name": "POST Invite To App",
					"value": "POST Invite To App",
					"action": "invite a user to the app, using one of your invites",
					"description": "invite a user to the app, using one of your invites",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/invite_to_app"
						}
					}
				},
				{
					"name": "POST Join Channel",
					"value": "POST Join Channel",
					"action": "join a channel.",
					"description": "join a channel.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/join_channel"
						}
					}
				},
				{
					"name": "POST Leave Channel",
					"value": "POST Leave Channel",
					"action": "leave a channel.",
					"description": "leave a channel.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/leave_channel"
						}
					}
				},
				{
					"name": "POST Me",
					"value": "POST Me",
					"action": "gets user",
					"description": "gets user",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/me"
						}
					}
				},
				{
					"name": "POST Record Action Trails",
					"value": "POST Record Action Trails",
					"action": "analytics",
					"description": "analytics",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/record_action_trails"
						}
					}
				},
				{
					"name": "POST Refresh Token",
					"value": "POST Refresh Token",
					"action": "gets an access_token from a refresh_token.",
					"description": "gets an access_token from a refresh_token.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/refresh_token"
						}
					}
				},
				{
					"name": "POST Resend Phone Number Auth",
					"value": "POST Resend Phone Number Auth",
					"action": "Resend phone number auth.",
					"description": "Resend phone number auth.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/resend_phone_number_auth"
						}
					}
				},
				{
					"name": "POST Search Clubs",
					"value": "POST Search Clubs",
					"action": "search clubs.",
					"description": "search clubs.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/search_clubs"
						}
					}
				},
				{
					"name": "POST Search Users",
					"value": "POST Search Users",
					"action": "search for users",
					"description": "search for users",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/search_users"
						}
					}
				},
				{
					"name": "POST Start Phone Number Auth",
					"value": "POST Start Phone Number Auth",
					"action": "Starts phone number auth.",
					"description": "Starts phone number auth.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/start_phone_number_auth"
						}
					}
				},
				{
					"name": "POST Update Notifications",
					"value": "POST Update Notifications",
					"action": "updates notification during signup.",
					"description": "updates notification during signup.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/update_notifications"
						}
					}
				},
				{
					"name": "POST Update Username",
					"value": "POST Update Username",
					"action": "edits username.",
					"description": "edits username.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/update_username"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /call_phone_number_auth",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Call Phone Number Auth"
					]
				}
			}
		},
		{
			"displayName": "GET /check_for_update",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Check For Update"
					]
				}
			}
		},
		{
			"displayName": "Is Testflight",
			"name": "is_testflight",
			"default": 1,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "is_testflight",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Check For Update"
					]
				}
			}
		},
		{
			"displayName": "POST /check_waitlist_status",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Check Waitlist Status"
					]
				}
			}
		},
		{
			"displayName": "POST /complete_phone_number_auth",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Complete Phone Number Auth"
					]
				}
			}
		},
		{
			"displayName": "POST /create_channel",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Create Channel"
					]
				}
			}
		},
		{
			"displayName": "POST /follow",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Follow"
					]
				}
			}
		},
		{
			"displayName": "GET /get_actionable_notifications",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Get Actionable Notifications"
					]
				}
			}
		},
		{
			"displayName": "GET /get_all_topics",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Get All Topics"
					]
				}
			}
		},
		{
			"displayName": "GET /get_channels",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Get Channels"
					]
				}
			}
		},
		{
			"displayName": "POST /get_club",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Get Club"
					]
				}
			}
		},
		{
			"displayName": "POST /get_clubs_for_topic",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Get Clubs For Topic"
					]
				}
			}
		},
		{
			"displayName": "POST /get_create_channel_targets",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Get Create Channel Targets"
					]
				}
			}
		},
		{
			"displayName": "GET /get_events",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Get Events"
					]
				}
			}
		},
		{
			"displayName": "Is Filtered",
			"name": "is_filtered",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "is_filtered",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Get Events"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "page_size",
			"default": 25,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "page_size",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Get Events"
					]
				}
			}
		},
		{
			"displayName": "Page",
			"name": "page",
			"default": 1,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "page",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Get Events"
					]
				}
			}
		},
		{
			"displayName": "POST /get_following",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Get Following"
					]
				}
			}
		},
		{
			"displayName": "GET /get_notifications",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Get Notifications"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "page_size",
			"default": 20,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "page_size",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Get Notifications"
					]
				}
			}
		},
		{
			"displayName": "Page",
			"name": "page",
			"default": 1,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "page",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Get Notifications"
					]
				}
			}
		},
		{
			"displayName": "POST /get_online_friends",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Get Online Friends"
					]
				}
			}
		},
		{
			"displayName": "POST /get_profile",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Get Profile"
					]
				}
			}
		},
		{
			"displayName": "POST /get_release_notes",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Get Release Notes"
					]
				}
			}
		},
		{
			"displayName": "GET /get_settings",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Get Settings"
					]
				}
			}
		},
		{
			"displayName": "POST /get_suggested_club_invites",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Get Suggested Club Invites"
					]
				}
			}
		},
		{
			"displayName": "GET /get_suggested_follows_all",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Get Suggested Follows All"
					]
				}
			}
		},
		{
			"displayName": "In Onboarding",
			"name": "in_onboarding",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "in_onboarding",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Get Suggested Follows All"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "page_size",
			"default": 50,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "page_size",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Get Suggested Follows All"
					]
				}
			}
		},
		{
			"displayName": "Page",
			"name": "page",
			"default": 1,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "page",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Get Suggested Follows All"
					]
				}
			}
		},
		{
			"displayName": "POST /get_suggested_follows_friends_only",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Get Suggested Follows Friends Only"
					]
				}
			}
		},
		{
			"displayName": "POST /get_suggested_follows_similar",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Get Suggested Follows Similar"
					]
				}
			}
		},
		{
			"displayName": "POST /get_suggested_invites",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Get Suggested Invites"
					]
				}
			}
		},
		{
			"displayName": "POST /get_suggested_speakers",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Get Suggested Speakers"
					]
				}
			}
		},
		{
			"displayName": "POST /get_topic",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Get Topic"
					]
				}
			}
		},
		{
			"displayName": "GET /get_users_for_topic",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Get Users For Topic"
					]
				}
			}
		},
		{
			"displayName": "Topic ID",
			"name": "topic_id",
			"default": 140,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "topic_id",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Get Users For Topic"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "page_size",
			"default": 25,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "page_size",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Get Users For Topic"
					]
				}
			}
		},
		{
			"displayName": "Page",
			"name": "page",
			"default": 1,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "page",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Get Users For Topic"
					]
				}
			}
		},
		{
			"displayName": "GET /get_welcome_channel",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"GET Get Welcome Channel"
					]
				}
			}
		},
		{
			"displayName": "POST /invite_from_waitlist",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Invite From Waitlist"
					]
				}
			}
		},
		{
			"displayName": "POST /invite_to_app",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Invite To App"
					]
				}
			}
		},
		{
			"displayName": "POST /join_channel",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Join Channel"
					]
				}
			}
		},
		{
			"displayName": "POST /leave_channel",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Leave Channel"
					]
				}
			}
		},
		{
			"displayName": "POST /me",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Me"
					]
				}
			}
		},
		{
			"displayName": "POST /record_action_trails",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Record Action Trails"
					]
				}
			}
		},
		{
			"displayName": "POST /refresh_token",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Refresh Token"
					]
				}
			}
		},
		{
			"displayName": "POST /resend_phone_number_auth",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Resend Phone Number Auth"
					]
				}
			}
		},
		{
			"displayName": "POST /search_clubs",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Search Clubs"
					]
				}
			}
		},
		{
			"displayName": "POST /search_users",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Search Users"
					]
				}
			}
		},
		{
			"displayName": "POST /start_phone_number_auth",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Start Phone Number Auth"
					]
				}
			}
		},
		{
			"displayName": "POST /update_notifications",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Update Notifications"
					]
				}
			}
		},
		{
			"displayName": "POST /update_username",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"POST Update Username"
					]
				}
			}
		},
];
