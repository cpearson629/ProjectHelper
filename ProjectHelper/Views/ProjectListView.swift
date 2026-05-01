import SwiftUI

struct ProjectListView: View {
    @Environment(ProjectStore.self) private var store
    @State private var showingNewProject = false
    @State private var newProjectName = ""

    var body: some View {
        NavigationStack {
            Group {
                if store.projects.isEmpty {
                    ContentUnavailableView(
                        "No Projects",
                        systemImage: "wrench.and.screwdriver",
                        description: Text("Tap + to start your first project")
                    )
                } else {
                    List {
                        ForEach(store.projects.indices, id: \.self) { index in
                            NavigationLink {
                                ProjectDetailView(index: index)
                            } label: {
                                ProjectRow(project: store.projects[index])
                            }
                        }
                        .onDelete(perform: store.deleteProjects)
                    }
                }
            }
            .navigationTitle("ProjectHelper")
            .toolbar {
                ToolbarItem(placement: .navigationBarLeading) {
                    if !store.projects.isEmpty {
                        EditButton()
                    }
                }
                ToolbarItem(placement: .primaryAction) {
                    Button {
                        showingNewProject = true
                    } label: {
                        Image(systemName: "plus")
                    }
                }
            }
            .alert("New Project", isPresented: $showingNewProject) {
                TextField("Project name", text: $newProjectName)
                Button("Create") {
                    let name = newProjectName.trimmingCharacters(in: .whitespaces)
                    guard !name.isEmpty else { return }
                    store.addProject(name: name)
                    newProjectName = ""
                }
                Button("Cancel", role: .cancel) {
                    newProjectName = ""
                }
            }
        }
    }
}

private struct ProjectRow: View {
    let project: Project

    var body: some View {
        VStack(alignment: .leading, spacing: 4) {
            Text(project.name)
                .font(.headline)
            HStack(spacing: 10) {
                Label(
                    "\(project.steps.count) step\(project.steps.count == 1 ? "" : "s")",
                    systemImage: "list.number"
                )
                if !project.images.isEmpty {
                    Label(
                        "\(project.images.count) photo\(project.images.count == 1 ? "" : "s")",
                        systemImage: "photo"
                    )
                }
            }
            .font(.caption)
            .foregroundStyle(.secondary)
        }
        .padding(.vertical, 2)
    }
}
